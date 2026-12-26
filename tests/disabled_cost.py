"""Offline host for one cold plugin run. Only invoked in a temporary home by test_disabled_cost.py."""

import json
import os
import sys
import threading
import time
from collections.abc import Callable
from dataclasses import asdict, dataclass, field
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

import httpx


@dataclass
class Window:
    prompts: list[str] = field(default_factory=list)
    jobs: int = 0
    model_calls: int = 0
    requests: int = 0


class Host:
    def __init__(self, enabled: bool) -> None:
        self.enabled = enabled
        self.window = Window()
        self.tools: dict[str, Callable[..., str]] = {}
        self.context: list[object] = []
        self.hooks: dict[str, Callable[..., str | None]] = {}

    def get_config(self, key: str, default: object = None) -> object:
        return self.enabled if key == "photo_test_tool" else default

    def register_tool(self, name: str, toolset: str, schema: dict[str, object], handler: Callable[..., str]) -> None:
        assert name not in self.tools
        self.tools[name] = handler
        self.context.append((toolset, name, schema))

    def register_skill(self, name: str, path: Path, description: str) -> None:
        self.context.append((name, description))

    def register_system_prompt_section(self, name: str, content: Callable[..., str], max_chars: int) -> None:
        self.context.append((name, content({"platform": "desktop"})[:max_chars]))

    def register_hook(self, name: str, callback: Callable[..., str | None]) -> None:
        assert name not in self.hooks
        self.hooks[name] = callback

    def dispatch_tool(self, name: str, args: object) -> str:
        if name == "cronjob_manage":
            self.job()
            return "{}"
        raise AssertionError(f"unexpected host tool: {name}")

    def job(self) -> None:
        self.window.jobs += 1

    def request(self, request: httpx.Request, **kwargs: object) -> None:
        self.window.requests += 1
        raise httpx.ConnectError("offline", request=request)

    def audit(self, event: str, args: tuple[object, ...]) -> None:
        # Count before refusing: even an attempt caught by the plugin must fail the comparison.
        if event in {"socket.getaddrinfo", "socket.gethostbyname", "socket.connect", "socket.sendto"}:
            self.window.requests += 1
            raise OSError("offline")
        if event in {"subprocess.Popen", "os.system", "os.posix_spawn", "os.fork"}:
            self.job()
            raise OSError("no child processes")

    def prompt(self, *messages: object) -> str:
        # Freeze at each call, before later hook or tool mutations can change the evidence.
        return json.dumps([self.context, *messages], ensure_ascii=False, separators=(",", ":"))

    def complete(self, *messages: object) -> str:
        self.window.model_calls += 1
        self.window.prompts.append(self.prompt(*messages))
        return "Five."

    def chat(self) -> None:
        session = {"platform": "desktop", "session_id": "sample"}
        for message in ("What is two plus three?", "Compare two and three in a chart."):
            note = self.hooks["pre_llm_call"](user_message=message, **session)
            assert bool(note) == ("chart" in message)
            reply = self.complete(message, note)
            if note:
                result = self.tools["block_guide"]({"blocks": ["chart"]}, **session)
                assert result.startswith('chart: write {"type": "chart"')
                self.hooks["post_tool_call"](tool_name="block_guide", result=result, **session)
                reply = self.complete(message, note, result)
            assert self.hooks["transform_llm_output"](response_text=reply, **session) is None


def run() -> None:
    home = Path.cwd()
    profile = home / ".hermes"
    assert sys.flags.isolated and home == Path.home() and profile == Path(os.environ["HERMES_HOME"])
    assert not profile.exists()
    sys.modules["hermes_constants"] = SimpleNamespace(get_hermes_home=lambda: profile)
    sys.path.insert(0, str(home))
    host = Host(sys.argv[1] == "on")
    sys.addaudithook(host.audit)
    with patch.object(threading.Thread, "start", host.job), patch.object(httpx.Client, "send", host.request):
        import hermes_genui

        assert Path(hermes_genui.__file__) == home / "hermes_genui/__init__.py"
        hermes_genui.register(host)
        assert host.tools and host.context and ("standin_photos" in host.tools) == host.enabled
        assert "hermes-genui" in host.prompt() and "show_blocks" in host.tools
        host.window.prompts.append(host.prompt())
        startup = host.window
        host.window = idle = Window()
        time.sleep(0.5)
        host.window = chat = Window()
        host.chat()
        assert not (profile / "cron/jobs.json").exists()
        print(json.dumps({"startup": asdict(startup), "idle": asdict(idle), "chat": asdict(chat)}))


if __name__ == "__main__":
    run()
