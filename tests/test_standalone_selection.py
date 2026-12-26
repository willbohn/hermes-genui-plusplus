"""Check the saved report in both shipped renderer entries, with a real mouse click."""

import json
from pathlib import Path

from disabled_cost import Host
from test_export_chrome import CDP, CHROME, real_click, wait_js
from test_graph_selection import CAVEAT, DATE, DAYS, FINDING, SOURCE, ask, report
from test_graph_selection import host as host
from test_standalone_accessibility import renderer as renderer
from test_standalone_browser import run_responsive_probe
from test_standalone_navigation import policy_meta, restricted_policy


def test_one_click_to_all_readings(host: Host, renderer: str, tmp_path: Path) -> None:
    values = [*range(14), *([None] * 15), 29]
    _, blocks = ask(host, "Any spikes in latency?", report(DATE, DAYS, values))
    page = tmp_path / "probe.html"
    page.write_text(
        '<!doctype html><meta charset="utf-8">' + policy_meta(restricted_policy(renderer))
        + '<div id="hb-standalone-root"></div><output hidden id="probe-result">{}</output>'
        '<script type="application/json" id="hb-standalone-data">' + json.dumps(blocks).replace("<", "\\u003c")
        + f'</script><script>{renderer}</script>', encoding="utf-8",
    )

    def verify(cdp: CDP) -> None:
        wait_js(cdp, "!!document.querySelector('.hb-blocks .hb-text')")
        wait_js(cdp, "!!document.querySelector('.hb-chart-line')")
        text = cdp.js("document.querySelector('.hb-blocks').innerText")
        assert all(t in text for t in (FINDING, CAVEAT, SOURCE, "15/30 rows have readings.", "Latency (ms)")), text
        # A run of 14 and an isolated point. No path across the 15 missing readings.
        assert cdp.js("document.querySelectorAll('.hb-chart-line').length") == 1
        assert cdp.js("document.querySelector('.hb-chart-line').getBBox().width < "
                      "document.querySelector('.hb-chart-svg').viewBox.baseVal.width / 2")
        assert cdp.js("document.querySelector('.hb-chart-dot').cx.baseVal.value > "
                      "document.querySelector('.hb-chart-line').getBBox().x + "
                      "document.querySelector('.hb-chart-line').getBBox().width")
        toggle = "document.querySelector('.hb-section-toggle')"
        assert cdp.js(f"[{toggle}.innerText, {toggle}.ariaExpanded, document.querySelector('table')]") == [
            "Full data", "false", None,
        ]
        wait_js(cdp, "document.getAnimations().every(a => a.playState !== 'running')")
        cdp.js(f"{toggle}.scrollIntoView({{block:'center'}})")
        real_click(cdp, f"{toggle}.getBoundingClientRect()")
        wait_js(cdp, f"{toggle}.ariaExpanded === 'true'")
        assert cdp.js("[...document.querySelectorAll('tbody tr')].map(r => [...r.cells].map(c => c.innerText))") == [
            [day, "null" if value is None else f"{value} ms"] for day, value in zip(DAYS, values, strict=True)
        ]

    run_responsive_probe(str(CHROME), page, tmp_path, after_probe=verify)
