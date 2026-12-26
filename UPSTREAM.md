# Review an upstream change for Hermes GenUI++

Review one behavior at a time, even when `sagarmainkar/hermes-genui` ships several in one commit.
Separate unrelated fixes and features into their own decisions and downstream PRs. Keep a fix with its tests
and any changes needed to make the text and drawing agree. Never sync an upstream branch or import a release unattended.

## Record the decision

Use a local note for each candidate. Include it in the downstream PR if you propose a change.
CI checks the code and bundles. Reviewers decide whether the change belongs in GenUI++.

1. **Source.** Link the exact upstream commit. Record the author, relevant files or hunks, prerequisites,
   and downstream base SHA. Check what the fork already has. Verify reuse rights and preserve credit,
   the [MIT notice](LICENSE), and any applicable third-party notices.
2. **Fit.** Show the problem with invented data. What becomes more accurate or easier to read? For a fix,
   show a failing test on the affected revision before testing the correction.
3. **Compatibility.** In a temporary home, check affected saved boards, settings, and tool calls. Compare values
   and labels in Desktop, the Webapp, text fallback, and exports where relevant. Check rollback to the prior pin.
4. **Cost.** Name the code, dependencies, tests, and migrations the fork would have to maintain. Account for
   data access and ongoing work. Compare builds with an optional feature disabled and absent on identical
   startup, idle, and chat workloads. Require zero extra prompt tokens, jobs, model calls, or network requests
   attributable to it. Follow the [paired test and rejection example](tests/disabled-cost.md) for each option.
   Missing evidence is not a pass.

Record the checks, results, limits, and reason for one of these outcomes:

- **Accept** the isolated change as written if it fits, passes the checks, and is worth maintaining.
- **Adapt** a useful change if only part fits. Specify what to keep and omit, then test the narrower version
  against the same criteria before taking it.
- **Reject** the change if the benefit does not justify the cost, rights are unclear, or a required check fails.
  Leave it out and note what evidence or redesign would warrant another look.

For example, suppose a label fix comes with a refresh service. **Adapt** the fix to wrap long labels in the
existing renderer without changing saved strings. Check a narrow board and its text fallback. **Reject** the
service if it schedules even one job while disabled. Reconsider only with evidence of no extra work. This is
a hypothetical bundle, not a claim about upstream.

## Worked decision: keep the control chart fix

**Accept, already inherited.** Sagar Mainkar's
[upstream change #150 in the fork's history](https://github.com/willbohn/hermes-genui-plusplus/commit/84625972911c0ade487cb5d6be9ce552fda29227)
addresses a report by David Celekli. The MIT-licensed fix is in the fork's `v0.5.0` starting point
(`394e03c8af13e4492417f52d551e39c7378584a1`). No import is needed. The same commit changes axis ticks in
`geometry.ts`. That rounding fix needs its own decision, not approval based on the spike test.

With readings `[20, 21, 19, 20, 22, 20, 21, 90]` labeled W1 through W8, the parent (`99a5f2f`) reported
“within the limits”. The fix sets the upper limit to the mean plus 2.66 times the average absolute change
between readings (`29.125 + 2.66 × 78 / 7 = 58.765`). Only W8 exceeds it. The text now names W8 and the
chart test expects the same point. Existing boards use the same inputs, but their interpretation changes.
The maintenance cost is keeping the calculation in `blocks/chart.py` and `statLayout.ts` aligned. The fix
adds no service, dependency, or stored field.

To check the decision, inspect `git show 8462597 -- blocks/chart.py web/src/blocks/chart/statLayout.ts`.
In the [test suites](CONTRIBUTING.md#checks), compare `test_a_control_marks_a_spike_among_a_few_readings`
in `tests/blocks/test_chart_kinds.py` with the spike case in `web/src/blocks/chart/statLayout.test.ts`.
These checks cover the calculation and fallback, not a live installation.

## Keep pins and releases independent

Propose accepted or adapted changes against this fork's `dev`. Run the [checks](CONTRIBUTING.md#checks),
rebuild affected bundles from source, and get independent review. A merge is not a release. For a separately
approved GenUI++ release, choose the fork's own version, update `plugin.yaml` and the changelog, validate the
plugin, and tag the tested release commit. Record the fork URL and full commit SHA as the pin and retain the
previous pin for rollback. Neither upstream tags nor a moving branch select that commit. Never deploy or
change an installation automatically. Users choose whether to update.

## Offer a fix upstream only by choice

Using GenUI++ never requires contributing. For a generally useful fix, first check the upstream project's
current contribution and AI rules, existing reports, and your right to share the work. Prepare a minimal
reproduction and patch without fork-only changes or private data. Contact maintainers or submit through their
preferred channel only with separate explicit permission. A downstream decision never authorizes outreach
or a catalog change.
