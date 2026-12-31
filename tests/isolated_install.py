"""Probe a disposable installation with real Hermes discovery and dispatch. Run via tests/isolated_install.sh."""

import asyncio
import json
import re
import sys
from pathlib import Path

NAME = "hermes-genui"
TOOLSETS = ("hermes_genui", "hermes_genui_assistant", "hermes_genui_ideas")


def check_tools(package: Path) -> None:
    from hermes_cli.plugins import discover_plugins, get_plugin_manager
    from tools.registry import registry

    discover_plugins()
    discover_plugins()  # the second caller must not register a second copy
    manager = get_plugin_manager()
    [plugin] = [p for p in manager.list_plugins() if p["name"] == NAME]
    assert plugin["enabled"] and not plugin["error"] and plugin["source"] == "user", plugin
    manifest = manager.installed_manifests()[NAME]
    assert Path(manifest.path) == package, manifest.path
    assert len(manifest.provides_tools) == len(set(manifest.provides_tools)), manifest.provides_tools
    expected = set(manifest.provides_tools) - {"standin_photos", "check_render_capability"}
    names = [name for group in TOOLSETS for name in registry.get_tool_names_for_toolset(group)]
    assert len(names) == len(expected) == plugin["tools"] and set(names) == expected, names
    print(f"One {NAME} package, {len(names)} distinct default tools")

    guide = registry.dispatch("block_guide", {"blocks": ["chart"]})
    assert isinstance(guide, str) and guide.startswith('chart: write {"type": "chart"'), guide
    blocks = [{"type": "heading", "text": "Sample report"}]
    reply = registry.dispatch("show_blocks", {"blocks": blocks})
    assert isinstance(reply, str) and reply.count("::blocks") == 1, reply
    [board_id] = re.findall(r'^::blocks\{id="([0-9a-f]{8})"\}$', reply, re.MULTILINE)
    board = package.parents[1] / "plugin-data" / NAME / "blocks" / f"{board_id}.json"
    assert json.loads(board.read_bytes()) == blocks
    print("Legacy guide and board calls passed")


async def check_renderer(package: Path) -> None:
    import httpx
    from fastapi import FastAPI
    from hermes_cli.web_routers import desktop_plugins as web

    root = package.parents[1] / "desktop-plugins"
    assert web.desktop_plugins_root() == root
    assert (await web.desktop_plugins_root_route())["root"] == str(root)
    report = await web.reconcile_desktop_plugins()
    assert not report["refused"] and not report["touched"], report
    listed = await web.list_desktop_plugins(str(root))
    assert [e["name"] for e in listed["entries"] if e["isDirectory"]] == [NAME], listed
    # Exercise the Webapp contract, including hosts that use request headers for cache validation.
    app = FastAPI()
    app.include_router(web.router)
    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as client:
        response = await client.get("/api/desktop-plugins/read", params={"path": str(root / NAME / "plugin.js")})
        response.raise_for_status()
        assert response.json()["text"].encode() == (package / "desktop/plugin.js").read_bytes()
    print("Webapp found one byte-identical renderer after two scans")


if __name__ == "__main__":
    if not (__debug__ and sys.flags.safe_path and Path.cwd() == Path.home() and Path(".genui-test").is_file()):
        raise SystemExit("Run tests/isolated_install.sh instead")
    from hermes_constants import get_default_hermes_root, get_hermes_home

    home = Path.cwd() / ".hermes"
    assert get_default_hermes_root() == get_hermes_home() == home
    installed = home / "plugins" / NAME
    check_tools(installed)
    asyncio.run(check_renderer(installed))
