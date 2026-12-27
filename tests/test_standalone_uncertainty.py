"""Read the shared scale from actual screen positions, not screenshots or source attributes."""

import importlib
import json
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
cases = json.loads((ROOT / "tests/fixtures/uncertainty.json").read_bytes())


@pytest.mark.parametrize("width,size,scheme", [(375, 28, "dark"), (1280, 14, "light")])
def test_frost_forecast(renderer: str, tmp_path: Path, monkeypatch: pytest.MonkeyPatch,
                        width: int, size: int, scheme: str) -> None:
    root = tmp_path / "blocks"
    reports = importlib.import_module("hermes_genui.core.dependency_report")
    api = importlib.import_module("hermes_genui.dashboard.plugin_api")
    monkeypatch.setattr(api.store, "default_root", lambda: root)
    monkeypatch.setattr(api.store, "profile_stores", lambda: [])
    addr = reports.publish(root, cases["valid"])
    app = FastAPI()
    app.include_router(api.router)
    with TestClient(app) as http:
        url = f"/blocks/{addr}"
        native = http.get(url).json()
        html = http.get(url + "/page").text
        warning = "**Incomplete report: saved fallback only. The original graph is not included.**"
        expected = "\n\n".join([warning, *cases["fallback"]])
        assert http.get(url + "/markdown").json()["markdown"] == expected
        assert http.get(url + "/markdown?version=1").json()["markdown"] == expected
    data = json.loads(html.split('id="hb-standalone-data" type="application/json">')[1].split('</script>')[0])
    assert native["pp_graph"] == data["pp_graph"] == cases["valid"]
    payload = data if renderer == (ROOT / "core/assets/standalone.js").read_text(encoding="utf-8") else native
    page = tmp_path / "probe.html"
    page.write_text(
        f'<!doctype html><html class="{scheme}"><meta charset="utf-8">' + policy_meta(restricted_policy(renderer))
        + f'<style>html {{color-scheme:{scheme}; --conversation-text-font-size:{size}px}}</style>'
        '<div id="hb-standalone-root"></div><output hidden id="probe-result">{}</output>'
        '<script type="application/json" id="hb-standalone-data">' + json.dumps(payload).replace("<", "\\u003c")
        + f'</script><script>{renderer}</script></html>', encoding="utf-8",
    )

    def verify(cdp: CDP) -> None:
        cdp.call("Emulation.setDeviceMetricsOverride", width=width, height=900, deviceScaleFactor=1, mobile=False)
        wait_js(cdp, "!!document.querySelector('.hb-blocks .hb-text')")
        assert cdp.js("document.querySelector('.hb-uncertainty')?.innerText.includes('Bounds (°C): ' + "
                      "'10th and 90th percentiles of predicted temperature')")
        assert cdp.js("[...document.querySelectorAll('.hb-observation')].map(e => e.innerText.trim())") == (
            cases["fallback"][4:])
        assert cdp.js("""[...document.querySelectorAll('.hb-band-track')].map(track => {
          const scale = track.getBoundingClientRect();
          const band = track.querySelector('.hb-band')?.getBoundingClientRect();
          const dot = track.querySelector('.hb-estimate')?.getBoundingClientRect();
          const value = x => Math.round(((x - scale.left) / scale.width * 5 - 2) * 100) / 100;
          return [band && value(band.left), band && value(band.right), dot && value((dot.left + dot.right)/2)];
        })""") == [[1, 3, 2], [None, None, None], [-2, 2, 0.5], [0, 0, 0], [None, None, 1]]
        toggle = "document.querySelector('.hb-graph-toggle')"
        for _ in range(3):
            cdp.key("Tab", "Tab", 9)
            if cdp.js(f"document.activeElement === {toggle}"):
                break
        assert cdp.js(f"{toggle}.matches(':focus-visible')")
        cdp.key(" ", "Space", 32)
        wait_js(cdp, f"{toggle}.ariaExpanded === 'true'")
        assert json.loads(cdp.js("document.querySelector('.hb-graph-data').textContent")) == cases["valid"]
        assert cdp.js("document.documentElement.scrollWidth <= innerWidth + 1")
        tree = cdp.call("Accessibility.getFullAXTree")["nodes"]
        names = [node.get("name", {}).get("value") for node in tree if not node["ignored"]]
        assert all(line in names for line in cases["fallback"])

    run_responsive_probe(str(CHROME), page, tmp_path, after_probe=verify)
