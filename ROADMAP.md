# Hermes GenUI++ roadmap

**Proposal for feedback.** Hermes GenUI++ is an independent fork of [Sagar Mainkar’s Hermes GenUI v0.5.0](https://github.com/sagarmainkar/hermes-genui/releases/tag/v0.5.0). This document describes the first release we would recommend as a replacement. It does not announce a release.

## What a good answer looks like

Ask which services slowed down after a release. The answer should lead with the finding and a graph comparing services on the same scale. If a service reported only half its measurements, show the gaps and the coverage warning beside the graph. If the evidence cannot support a conclusion, say so instead of ranking the services.

Use a graph without waiting for a separate request when it makes a trend, comparison, outlier or relationship easier to see. For a single value or a short instruction, use plain text. Keep the complete table one click away, with units, sources and qualifications intact.

## 1. Make the numbers agree

Start with a report that can be checked by hand. Use the same inputs in chat, the full board and the downloaded report.

- Mix a nested cell holding 1,200 with a flat row holding 1,800. Both rows must appear and the total must be 3,000. Never label a partial sum as the full total.
- Export a 30-row table with a critical qualification at the end of a cell longer than 500 characters. Verify the last row and the last sentence, including when the table starts collapsed. Let readers expand and copy the complete text in chat.
- Distinguish missing values from zero. Keep gaps visible and explain the denominator behind a percentage. Show material caveats without requiring a click.

A compact chat preview is useful. A downloaded report must not inherit the preview’s limits.

## 2. Add eight graph types

Build and test these in small batches. All eight must work in Hermes Desktop and the Webapp before the recommended switch. Every graph needs a useful text or table equivalent elsewhere.

### Relationships and schedules

- **Branching dependency graph:** Which jobs depend on a failed build? Preserve shared dependencies and distinguish cycles from repeated labels.
- **Sequence diagram:** Which service called which, and when? Keep retries, responses and event order explicit.
- **Gantt chart:** Which tasks overlap? Preserve the calendar, milestones and date boundaries.
- **State transition diagram:** How can an order return to review? Label the transition conditions and show loops.

### Comparisons and distributions

- **Uncertainty bands:** How precise is the estimate? Label what the bounds mean. Never invent intervals or bridge missing observations.
- **Small multiples:** Which service changed most? Share scales and units across comparable panels.
- **Violin plot:** Do two groups with similar medians have different distributions? Show sample sizes and use raw points when a smooth density would mislead.
- **Sankey diagram:** Where did the volume go? Show flow values and account for unmatched amounts rather than silently balancing them.

Test each view at narrow widths, with larger text, keyboard navigation, and light and dark themes. Check that labels, directions and values survive rendering. A screenshot alone cannot verify the numbers.

## 3. Keep reports useful outside Hermes

Export portable Markdown with a description and exact data. Use Mermaid where it preserves the meaning. If it cannot express the graph faithfully, include a locally generated image with the report. Prefer SVG for sharp labels and lines, WebP for compact raster images, and PNG only when necessary. Check readability and file size on the same examples.

Open the report offline. Verify that the visual assets travel with it and that the reader can still recover the finding, caveats and values if images are blocked. No particular Markdown reader or hosted rendering service should be required.

## 4. Prove the switch is reversible

In an isolated installation, open existing conversations, boards and dashboards. Verify settings, saved state and existing tool calls. Check that only one renderer handles each board.

Create a board for each new graph, switch back to the original plugin and read the fallback in the same conversation. Reinstall GenUI++ and verify that the original graph data survived. Do not recommend replacing a working installation until this round trip passes.

## How we review upstream changes

Review fixes separately from features. Adopt, adapt or decline each change based on accuracy, readability, compatibility and cost. For example, take a label-wrapping fix even if we decline a bundled background service.

An optional feature that adds background work or prompt overhead must cost nothing while disabled. Compare idle work, network requests, model calls and prompt size with the feature absent. If it cannot meet that bar, keep it out. No upstream release automatically changes an installation.

## Feedback wanted

Which graph would change a decision you make? What would be misleading if a report omitted it? A small example with invented data is enough. Using the project without contributing is welcome. Share only material you have the right to publish.

AI assistance: Hermes Agent helped investigate table behavior, organize the release criteria and draft this roadmap.
