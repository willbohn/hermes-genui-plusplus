"""Check the same report in Chromium through both renderer entries, not live clients."""

import importlib
import json
import subprocess
from itertools import product
from pathlib import Path

import pytest
from conftest import ROOT, load_plugin_package
from test_export_chrome import CDP, CHROME, ESBUILD, wait_js
from test_standalone_browser import run_responsive_probe
from test_standalone_navigation import policy_meta, restricted_policy

BOARD = (ROOT / "tests/fixtures/accessible-flow.json").read_text(encoding="utf-8")
WARNING = "Only 2 of 3 runs reported. Missing is not zero."
JOBS = [["Build", "2028-02-28", "12 min"], ["Test", "2028-02-29", "0 min"], ["Ship", "2028-03-01", "Missing"]]
DETAILS = ["Build to Test to Ship. Source: sample log.", *[f"{job}: {date}, {time}." for job, date, time in JOBS]]


def test_flow_without_graphics() -> None:
    load_plugin_package()
    blocks = json.loads(BOARD)
    assert importlib.import_module("hermes_genui.core.check").check_blocks(blocks) == []
    text = importlib.import_module("hermes_genui.hooks.text_fallback").blocks_as_text(blocks)
    lines = text.splitlines()
    assert WARNING in lines
    assert [line for line in lines if "(holds:" in line] == [
        f"{i}. {job} (holds: {date}, {time})" for i, (job, date, time) in enumerate(JOBS, 1)
    ]
    assert [line for line in lines if line in DETAILS] == DETAILS


# Supply React and the registration boundary as in web/installed.test.mjs.
NATIVE = """
import { createRoot } from 'react-dom/client';
import plugin from '../desktop/plugin.js';
const claims = [];
plugin.register({
  register(entry) {
    if (entry.area === 'transcript-directive' && entry.data.name === 'blocks') claims.push(entry);
  },
  setInterval() {},
  async rest(path, init) {
    if (init?.sessionId !== 'sample') throw Error('Wrong session');
    if (window.reportRoutes) {
      window.reportRequests.push(path);
      return window.reportRoutes[path] ?? {};
    }
    if (path !== '/blocks/a1b2c3d4?portable=1') return {};
    const data = JSON.parse(document.querySelector('#hb-standalone-data').textContent);
    return Array.isArray(data) ? {blocks: data} : data;
  }
});
if (claims.length !== 1) throw Error('Expected one blocks directive');
createRoot(document.querySelector('#hb-standalone-root')).render(
  claims[0].data.render({attrs: {id: window.reportId ?? 'a1b2c3d4'}, sessionId: 'sample', streaming: false})
);
"""

# Fail a real layout effect, not the reader or the entire page. Keep throwing across React retries.
FAIL_LAYOUT = """
const measure = Element.prototype.getBoundingClientRect;
Element.prototype.getBoundingClientRect = function () {
  if (this.matches('.hb-flow-box')) throw Error('Synthetic flow layout failure');
  return measure.call(this);
};
"""


@pytest.fixture(scope="module", params=["native", "standalone"])
def renderer(request: pytest.FixtureRequest) -> str:
    if not CHROME or not ESBUILD.exists():
        pytest.skip("Install Chromium and web dependencies")
    if request.param == "standalone":
        return (ROOT / "core/assets/standalone.js").read_text(encoding="utf-8")
    return native_bundle()


def native_bundle() -> str:
    if not CHROME or not ESBUILD.exists():
        pytest.skip("Install Chromium and web dependencies")
    return subprocess.run(
        [ESBUILD, "--bundle", "--alias:@hermes/plugin-sdk=./test-sdk.mjs",
         "--alias:react=./node_modules/react", "--minify"],
        cwd=ROOT / "web", input=NATIVE, text=True, capture_output=True, check=True, timeout=60,
    ).stdout


# Check the arrowhead itself in screen coordinates. DOM order alone misses a rotated or reversed arrow.
ARROWS = """
[...document.querySelectorAll('.hb-flow-arrow path')].map((path, i) => {
  const boxes = document.querySelectorAll('.hb-flow-node');
  const a = boxes[i].getBoundingClientRect(), b = boxes[i+1].getBoundingClientRect();
  const at = length => path.getPointAtLength(length).matrixTransform(path.getScreenCTM());
  const tip = at(path.getTotalLength() - Math.hypot(6, 6));
  const wing = at(path.getTotalLength());
  if (a.right <= wing.x && wing.x < tip.x && tip.x <= b.left) return 'right';
  if (a.bottom <= wing.y && wing.y < tip.y && tip.y <= b.top) return 'down';
  return 'wrong direction or misplaced';
})
"""


def check_data(cdp: CDP) -> None:
    """Reach the equivalent without hover or a scripted click, including after a failed draw."""
    toggle = "document.querySelector('.hb-section-toggle')"
    assert cdp.js("document.querySelector('.hb-blocks .hb-text').innerText") == WARNING
    assert cdp.js(f"{toggle}.innerText") == "Full job data"
    assert cdp.js(f"{toggle}.ariaExpanded") == "false"
    assert cdp.js("document.documentElement.scrollWidth <= innerWidth + 1")
    assert cdp.js("document.querySelector('.hb-blocks .hb-text').checkVisibility("
                  "{opacityProperty: true, visibilityProperty: true})")
    assert not cdp.js("!!document.querySelector('.hb-section-body')")
    # Native has Expand and Export before the report. Neither may trap focus.
    for _ in range(3):
        cdp.key("Tab", "Tab", 9)
        if cdp.js(f"document.activeElement === {toggle}"):
            break
    assert cdp.js(f"{toggle}.matches(':focus-visible') && getComputedStyle({toggle}).outlineWidth !== '0px'")
    cdp.key(" ", "Space", 32)
    wait_js(cdp, f"{toggle}.ariaExpanded === 'true'")
    assert cdp.js("[...document.querySelectorAll('.hb-section-body .hb-text')].map(el => el.innerText)") == DETAILS
    assert cdp.js("document.documentElement.scrollWidth <= innerWidth + 1")
    # innerText alone can return the contents of a hidden element. Check layout after entry animations.
    wait_js(cdp, """!document.querySelector('.hb-blocks').getAnimations({subtree: true}).length &&
    [...document.querySelectorAll(
        '.hb-blocks .hb-text,.hb-section-toggle,.hb-flow-label,.hb-flow-chip,.hb-flow-arrow svg,.hb-block-failed'
    )].every(el => el.checkVisibility({opacityProperty: true, visibilityProperty: true}) &&
        el.getBoundingClientRect().width > 0 && el.scrollWidth <= el.clientWidth + 1)""")
    tree = cdp.call("Accessibility.getFullAXTree")["nodes"]
    names = [(node["role"]["value"], node.get("name", {}).get("value")) for node in tree if not node["ignored"]]
    assert ("button", "Full job data") in names
    for line in [WARNING, *DETAILS]:
        assert ("StaticText", line) in names
    # Native button activation needs the keypress character as well as keydown.
    cdp.call("Input.dispatchKeyEvent", type="keyDown", key="Enter", code="Enter", text="\r", windowsVirtualKeyCode=13)
    cdp.call("Input.dispatchKeyEvent", type="keyUp", key="Enter", code="Enter", windowsVirtualKeyCode=13)
    wait_js(cdp, f"{toggle}.ariaExpanded === 'false' && !document.querySelector('.hb-section-body')")
    assert cdp.js(f"document.activeElement === {toggle}")


@pytest.mark.parametrize("width,height,size,scheme,failed", [
    *((w, h, size, scheme, False) for (w, h), size, scheme in product(
        [(375, 812), (1280, 900)], [14, 28], ["light", "dark"],
    )),
    pytest.param(375, 812, 28, "dark", True, id="failed-draw"),
])
def test_report_accessibility(
    renderer: str, tmp_path: Path, width: int, height: int, size: int, scheme: str, failed: bool,
) -> None:
    page = tmp_path / "probe.html"
    script = (FAIL_LAYOUT if failed else "") + renderer
    assert "</script" not in script.lower()
    ink, paper = ("#e6edf3", "#0d1117") if scheme == "dark" else ("#1f2328", "#ffffff")
    page.write_text(
        f'<!doctype html><html class="{scheme}"><head><meta charset="utf-8">'
        + policy_meta(restricted_policy(script))
        + f'<style>html {{color-scheme:{scheme}; --foreground:{ink}; background:{paper};'
        f' --conversation-text-font-size:{size}px}}</style></head><body>'
        '<div id="hb-standalone-root"></div><output hidden id="probe-result">{}</output>'
        '<script type="application/json" id="hb-standalone-data">' + BOARD.replace("<", "\\u003c")
        + f'</script><script>{script}</script></body></html>', encoding="utf-8",
    )

    def verify(cdp: CDP) -> None:
        cdp.call("Emulation.setDeviceMetricsOverride", width=width, height=height,
                 deviceScaleFactor=1, mobile=False)
        wait_js(cdp, "!!document.querySelector('.hb-section-toggle')")
        assert cdp.js("[innerWidth, innerHeight]") == [width, height]
        assert cdp.js("getComputedStyle(document.querySelector('.hb-blocks .hb-text')).fontSize") == f"{size}px"
        assert cdp.js("getComputedStyle(document.querySelector('.hb-blocks')).color") == (
            "rgb(230, 237, 243)" if scheme == "dark" else "rgb(31, 35, 40)"
        )
        if failed:
            wait_js(cdp, "!!document.querySelector('.hb-block-failed[role=note]')")
            assert cdp.js("document.querySelector('.hb-block-failed').innerText") == "This part couldn't be drawn."
            assert not cdp.js("!!document.querySelector('.hb-flow')")
        else:
            direction = "down" if width == 375 else "right"
            wait_js(cdp, f"!!document.querySelector('.hb-flow-{direction}')")
            assert not cdp.js("!!document.querySelector('.hb-block-failed')")
            assert cdp.js("document.querySelector('.hb-flow .hb-card-title').innerText") == "Job duration"
            assert cdp.js("""[...document.querySelectorAll('.hb-flow-node')].map(node =>
                [...node.querySelectorAll('.hb-flow-label,.hb-flow-chip')].map(el => el.innerText))""") == JOBS
            font = cdp.js("getComputedStyle(document.querySelector('.hb-flow-label')).fontSize")
            assert font == ("26px" if size == 28 else "13px")
            assert cdp.js(ARROWS) == [direction, direction]
        check_data(cdp)

    run_responsive_probe(str(CHROME), page, tmp_path, after_probe=verify)
