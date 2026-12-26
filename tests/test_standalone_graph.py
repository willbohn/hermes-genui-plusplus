"""Feed the same valid and damaged sources through the native and standalone board routes."""

import importlib
import json
from hashlib import sha256
from pathlib import Path

import pytest
from conftest import ROOT, load_plugin_package
from fastapi import FastAPI
from fastapi.testclient import TestClient
from test_export_chrome import CDP, CHROME, wait_js
from test_standalone_accessibility import renderer as renderer
from test_standalone_browser import run_responsive_probe
from test_standalone_navigation import policy_meta, restricted_policy

load_plugin_package()
reports = importlib.import_module("hermes_genui.core.dependency_report")
cases = json.loads((ROOT / "tests/fixtures/graphs.json").read_bytes())


@pytest.mark.parametrize("case", ["valid", "malformed", "unknown"])
def test_graph_routes(tmp_path: Path, monkeypatch: pytest.MonkeyPatch, case: str) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["valid"])
    board = root / f"{addr}.json"
    path = root.parent / "plusplus" / addr / "1.json"
    stored = json.loads(board.read_bytes())
    if case != "valid":
        # A well-bound but unsupported source, not just a bad checksum.
        record = json.loads(path.read_bytes())
        record["payload"]["graph"] = cases[case]
        record["sha256"] = sha256(json.dumps(record["payload"], sort_keys=True).encode()).hexdigest()
        stored["blocks"][0]["pp_source"] = "1:" + record["sha256"]
        path.write_text(json.dumps(record))
        board.write_text(json.dumps(stored))
    before = {p: p.read_bytes() for p in (board, path)}
    api = importlib.import_module("hermes_genui.dashboard.plugin_api")
    monkeypatch.setattr(api.store, "default_root", lambda: root)
    monkeypatch.setattr(api.store, "profile_stores", lambda: [])
    app = FastAPI()
    app.include_router(api.router)
    with TestClient(app) as http:
        url = f"/blocks/{addr}"
        native = http.get(url).json()
        standalone = http.get(url + "/page").text
        markdown = http.get(url + "/markdown").json()["markdown"]
        pinned = http.get(url + "/markdown?version=1").json()["markdown"]
    data = json.loads(standalone.split('id="hb-standalone-data" type="application/json">')[1].split('</script>')[0])
    assert native["stored"] == stored and native["blocks"] == data["blocks"] == stored["blocks"]
    # Even when the board can read the separate graph, neither Markdown file embeds it.
    warning = "**Incomplete report: saved fallback only. The original graph is not included.**"
    assert pinned == markdown == "\n\n".join([warning, *cases["fallback"]])
    for response in (native, data):
        if case == "valid":
            assert response["pp_graph"] == cases[case]
        else:
            assert "pp_graph" not in response
            assert reports.read(root, addr, revision=1).warning
    assert all(p.read_bytes() == raw for p, raw in before.items())


def test_ambiguous_or_inline_source(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["valid"])
    board = root / f"{addr}.json"
    raw = board.read_bytes()
    api = importlib.import_module("hermes_genui.dashboard.plugin_api")
    monkeypatch.setattr(api.store, "default_root", lambda: root)
    monkeypatch.setattr(api.store, "profile_stores", lambda: [])
    app = FastAPI()
    app.include_router(api.router)
    with TestClient(app) as http:
        url = f"/blocks/{addr}"
        assert "pp_graph" not in http.get(url + "?version=1").json()
        board.write_bytes(b'{"blocks": [], ' + raw[1:])
        assert "pp_graph" not in http.get(url).json()
        board.write_text(json.dumps({**json.loads(raw), "pp_graph": cases["series"]}))
        assert "pp_graph" not in http.get(url).json()
        page = http.get(url + "/page")
        assert page.status_code == 200 and '"pp_graph":' not in page.text


def test_graph_text_in_both_renderers(renderer: str, tmp_path: Path) -> None:
    root = tmp_path / "blocks"
    addr = reports.publish(root, cases["valid"])
    blocks = reports.store.load(addr, root)["blocks"]
    page = tmp_path / "probe.html"
    page.write_text(
        '<!doctype html><meta charset="utf-8">' + policy_meta(restricted_policy(renderer))
        + '<div id="hb-standalone-root"></div><output hidden id="probe-result">{}</output>'
        '<script type="application/json" id="hb-standalone-data">' + json.dumps(blocks).replace("<", "\\u003c")
        + f'</script><script>{renderer}</script>', encoding="utf-8",
    )

    def verify(cdp: CDP) -> None:
        wait_js(cdp, "!!document.querySelector('.hb-blocks .hb-text')")
        lines = cdp.js("[...document.querySelectorAll('.hb-blocks .hb-text')].map(el => el.innerText)")
        assert lines == cases["fallback"]

    run_responsive_probe(str(CHROME), page, tmp_path, after_probe=verify)
