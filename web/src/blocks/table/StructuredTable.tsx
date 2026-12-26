// A table with typed columns, a local filter, ten-row pages, a computed footer and source chips.
// With `interactive: true` it becomes a work surface too: the search row, a tick column and one button whose label
// IS the state ("Select" with nothing ticked, "Send" with a selection) that sends the ticked rows into the chat as
// one message. The selection is the reader's own message, written by ticking rows, so it is submitted whatever
// its length; the command/file guard still holds it back (text about trust, not about who typed it), and a tap the
// host refuses falls back to the composer. The word under
// the tools is only ever the host's own answer, and only the LAST tap may write it. A tick belongs to the
// row's DATA, not to a seat, a page or a hidden filter, so it rides filtering and paging and survives a
// refresh that keeps the data (pick.ts has the whole rule). A table without that word draws exactly what it
// drew before it existed.
import { useContext, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { cutAtWord } from "../../core/fields";
import { BoardPersistence } from "../../core/blockState";
import { makeSentRows, readSentRows } from "./sentRows";
import {
  TableSubmissions,
  subscribeNoTableSubmissions,
} from "./submissionLifetime";
import { RenderCapabilities } from "../../core/renderCapabilities";
import { BlockActions, SENT_WORDS, type SendResult } from "../../host/actions";
import { useInfo } from "../../core/info/useInfo";
import { Icon } from "../../lib/Icon";
import { InDisclosure } from "../layout/Containers";
import { LongCell, PREVIEW_LIMIT } from "./LongCell";
import { shownAmount, shownCell, wraps } from "./cells";
import { livePicks, pickedMessage, rowKey, rowMatches, selectedRows } from "./pick";
import type { Aggregate, Gap, TableColumn, StructuredRow, StructuredTable as TableBlock } from "./read";

const PAGE = 10;

/** Add the decimal digits together before converting back to a display number. In particular,
 *  0.1 + 0.2 - 0.3 must not leave a tiny balance. Number strings may use scientific notation. */
function decimalSum(values: number[]): number {
  const parts = values.map(value => {
    const [digits, exponent] = String(value).split("e");
    const scale = (digits.split(".")[1]?.length ?? 0) - Number(exponent ?? 0);
    return { units: BigInt(digits.replace(".", "")), scale };
  });
  const scale = Math.max(...parts.map(p => p.scale));
  const units = parts.reduce((sum, p) => sum + p.units * 10n ** BigInt(scale - p.scale), 0n);
  return Number(`${units}e${-scale}`);
}

/** Use all matches, not just the current page. A partial statistic must carry its coverage. */
function footer(rows: StructuredRow[], column: TableColumn, a: Aggregate, query: string) {
  const values: number[] = [];
  const gaps = new Map<Gap, number>();
  for (const row of rows) {
    const cell = row.cells[column.id];
    if (cell?.value !== undefined) values.push(cell.value);
    else {
      const reason = cell?.gap ?? "missing";
      gaps.set(reason, (gaps.get(reason) ?? 0) + 1);
    }
  }
  const count = values.length;
  const withheld = !count || gaps.has("conflict");
  let label = { sum: "Total", avg: "Average", min: "Minimum", max: "Maximum", count: "Count" }[a.op];
  let scope = query ? `Filter “${query}”` : "All rows";
  if (withheld || gaps.size) {
    const reasons = [...gaps].map(([reason, n]) => `${n} ${reason}`).join(", ") || "no matches";
    scope += `; ${count} of ${rows.length}, ${rows.length - count} omitted (${reasons})`;
    const status = withheld ? "Withheld" : "Subtotal";
    label = a.op === "sum" ? (withheld ? "Withheld · Sum" : status) : `${status} · ${label}`;
  } else if (a.label !== column.label && a.label !== label) {
    label = `${a.label} · ${label}`;
  }
  let result = "";
  if (a.op === "count") result = `: ${count}`;
  else if (!withheld) {
    const sum = decimalSum(values);
    const value = { sum, avg: sum / count, min: Math.min(...values), max: Math.max(...values) }[a.op];
    result = `: ${shownAmount(value, column)}`;
  }
  return <><span className="hb-table-aggregate-label">{label}</span>{result} ({scope})</>;
}

/** What the button says: a process ("Select") while nothing is ticked, an action ("Send") once something is.
 *  The accessible name and the hover carry the rest, so the pill stays narrow where a card hugs a narrow table. */
function sendLabel(chosen: number): string {
  return chosen ? "Send" : "Select";
}

export function StructuredTable(table: TableBlock) {
  const {
    caption, columns, rows, filterable, page,
    aggregates, interactive, path,
  } = table;

  const submissions = useContext(TableSubmissions);
  const persistence = useContext(BoardPersistence);

  const submissionPath =
    submissions !== null &&
    interactive &&
    typeof path === "string" &&
    path.length > 0
      ? path
      : null;

  const localRecord = useSyncExternalStore(
    submissions?.subscribe ?? subscribeNoTableSubmissions,
    () => submissionPath !== null && submissions !== null
      ? submissions.getRecord(submissionPath)
      : null,
    () => null,
  );

  const previousRecord =
    submissionPath !== null
      ? readSentRows(
          localRecord ?? persistence?.read(submissionPath),
          table,
        )
      : null;

  const previousIndices = new Set(previousRecord?.rows ?? []);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(page);
  const inDisclosure = useContext(InDisclosure);
  const [all, setAll] = useState(inDisclosure);
  const [picked, setPicked] = useState<string[]>([]); // ticked rows, by their DATA (see pick.rowKey)
  // The last answer AND the message it answers: a word may only describe the selection on screen right now, so a
  // choice that changed while the host was thinking can never be labelled with the old message's result.
  const [answer, setAnswer] = useState<{ text: string; where: SendResult | "pending" } | null>(null);
  // Which tap an answer belongs to: only the LAST tap may write the word, so a slow answer from an earlier one
  // never mislabels the newest choice.
  const taps = useRef(0);
  const { send } = useContext(BlockActions);
  const { chatActions } = useContext(RenderCapabilities);
  // Removal is real removal: a refresh whose SOURCE data dropped (or replaced) a ticked row discards that tick
  // before this render commits, the documented render-phase adjustment for retiring state when the data
  // underneath it changes. Discarding, not hiding, is what keeps a reappearing identical row from coming back
  // ticked and armed to send a choice the reader no longer holds.
  const live = livePicks(rows, columns, picked);
  if (live.length !== picked.length) setPicked(live);
  const searching = filterable || interactive;
  const filtered = useMemo(() => {
    if (!searching) return rows;
    return rows.filter((row) => rowMatches(row, columns, query));
  }, [rows, columns, query, searching]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const current = Math.min(at, pages);
  const slice = all ? filtered : filtered.slice((current - 1) * PAGE, current * PAGE);
  // React keys follow the ROW'S DATA, not its seat: a refresh that reorders rows keeps each row's DOM node, and any
  // focus inside it, with its own data, so Space still ticks the row the reader had focused. Identical rows are told
  // apart by how many copies came before them, since equal data is one selection but two rows on screen.
  const rowKeys = useMemo(() => {
    const seen = new Map<string, number>();
    const byRow = new Map<StructuredRow, string>();
    for (const row of rows) {
      const base = rowKey(row, columns);
      const copy = seen.get(base) ?? 0;
      seen.set(base, copy + 1);
      byRow.set(row, `${base}#${copy}`);
    }
    return byRow;
  }, [rows, columns]);
  const chosen = selectedRows(rows, columns, picked);
  const message = pickedMessage(caption, columns, rows, picked);
  const span = columns.length + (interactive ? 1 : 0);
  // The first column stays put (sticky) once any row has details, so a row's ⓘ is always in view.
  const anyInfo = rows.some((r) => r.info?.length);

  return (
    <div className={`hb-card hb-table-card hb-table hb-table-structured${interactive ? " hb-table-interactive" : ""}`}>
      {/* Wider than the chat (a phone), the table scrolls sideways in here; a row's open details fit the part in view
          (table.css). */}
      {pages > 1 && <button className="hb-table-scope" type="button" aria-expanded={all} onClick={() => setAll(!all)}>
        {all ? `Show ${PAGE} per page` : `Show all ${filtered.length}${query.trim() ? " matching" : ""} rows`}
      </button>}
      <div className="hb-table-x">
      <table className="hb-table-grid">
        {caption && <caption className="hb-table-caption">{caption}</caption>}
        <thead>
          <tr>
            {interactive && <th className="hb-pick" scope="col" aria-label="Select" />}
            {columns.map((c, ci) => <th key={c.id} scope="col" className={cellClass(c.align, anyInfo && ci === 0)}>{c.label}</th>)}
          </tr>
        </thead>
        <tbody>
          {slice.map((row) => {
            const key = rowKey(row, columns);
            const first = columns[0] ? cutAtWord(shownCell(row.cells[columns[0].id], columns[0]), PREVIEW_LIMIT) : "";
            return (
              <TableRow
                key={rowKeys.get(row) ?? rowKey(row, columns)}
                row={row}
                rows={rows}
                columns={columns}
                id={`rows.${rows.indexOf(row)}`}
                first={first}
                span={span}
                sticky={anyInfo}
                previouslySent={previousIndices.has(rows.indexOf(row))}
                pick={interactive ? {
                  checked: picked.includes(key),
                  onChange: () => setPicked((p) => (p.includes(key) ? p.filter((x) => x !== key) : [...p, key])),
                  label: `Select row ${first || `#${rows.indexOf(row) + 1}`}`,
                } : null}
              />
            );
          })}
          {!slice.length && (
            <tr>
              <td colSpan={span} className="hb-table-empty-cell">
                {searching && query.trim() ? `Nothing matches “${query.trim()}”.` : "No rows match."}
              </td>
            </tr>
          )}
        </tbody>
        {aggregates.length > 0 && (
          <tfoot>
            <tr>
              {interactive && <td className="hb-pick" />}
              {columns.map(column => (
                <td key={column.id}>
                  {aggregates.filter(a => a.column === column.id).map((a, i) => (
                    <div key={i}>{footer(filtered, column, a, searching ? query.trim() : "")}</div>
                  ))}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
      </div>
      {(searching || (!all && pages > 1)) && (
        <div className="hb-table-tools">
          {searching && <input type="search" value={query} placeholder="Filter rows" aria-label="Filter rows"
            onChange={(e) => { setQuery(e.target.value); setAt(1); }} />}
          {interactive && (
            <button
              type="button"
              className="hb-pill hb-table-send"
              title={!chatActions ? "No chat here." : chosen.length ? message : "Tick a row, then send it"}
              aria-label={chosen.length
                ? `Send ${chosen.length} selected ${chosen.length === 1 ? "row" : "rows"} to the chat`
                : "Select a row to send to the chat"}
              disabled={!chatActions || !chosen.length}
              onClick={async () => {
                if (!chatActions || !chosen.length) return;
                // Capture the actual message's rows before dispatch.
                // Later selections and refused taps cannot replace it.
                const submitted =
                  submissionPath !== null
                    ? makeSentRows(table, picked)
                    : null;

                const submissionToken =
                  submissions !== null &&
                  submissionPath !== null &&
                  submitted !== null
                    ? submissions.begin(submissionPath, submitted)
                    : null;

                const tap = ++taps.current;
                setAnswer({ text: message, where: "pending" });

                let where: SendResult = "unknown";
                try {
                  const result = await send(message, { force: true });
                  if (
                    typeof result === "string" &&
                    Object.prototype.hasOwnProperty.call(SENT_WORDS, result)
                  ) where = result;
                } catch {
                  // A lost acknowledgement does not prove non-delivery.
                }

                // Persistence follows confirmed delivery, not the
                // latest-tap rule used by the transient feedback word.
                if (submissions !== null && submissionToken !== null) {
                  submissions.finish(
                    submissionToken,
                    where,
                    persistence !== null
                      ? (key, record) => {
                          persistence.edit(key, record);
                        }
                      : undefined,
                  );
                }

                if (tap === taps.current) setAnswer({ text: message, where });
              }}
            >
              <Icon name="spark" size={14} stroke={2.2} /><span className="hb-pill-label">{sendLabel(chosen.length)}</span>
            </button>
          )}
          {!all && pages > 1 && <div className="hb-table-pages">
            <button type="button" disabled={current === 1} onClick={() => setAt(Math.max(1, current - 1))} aria-label="Previous page">‹</button>
            <span>Page {current} of {pages}</span>
            <button type="button" disabled={current === pages} onClick={() => setAt(Math.min(pages, current + 1))} aria-label="Next page">›</button>
          </div>}
        </div>
      )}
      {interactive && (
        <div className="hb-table-status" role="status" aria-live="polite">
          {!chatActions ? "Sending unavailable in this view." : answer && answer.text === message
            ? answer.where === "pending" ? "Pending…" : SENT_WORDS[answer.where]
            : ""}
        </div>
      )}
    </div>
  );
}

function cellClass(align: string | undefined, sticky: boolean, wrap = false): string | undefined {
  const classes = [
    align ? `hb-align-${align}` : "",
    sticky ? "hb-table-sticky-first" : "",
    wrap ? "hb-wrap" : "",
  ].filter(Boolean);
  return classes.length ? classes.join(" ") : undefined;
}

type RowPick = { checked: boolean; onChange: () => void; label: string };

/** One row. A row with details (`info`) has its ⓘ in the first cell, opens them on a tap (the tick box, a link and
 *  the ⓘ keep their own taps; the ⓘ is the keyboard way in) and shows them in a row under itself. `id` is the row's
 *  index path, e.g. "rows.3", in the whole table (not its page). */
function TableRow({ row, rows, columns, id, first, span, sticky, pick, previouslySent }: {
  row: StructuredRow; rows: StructuredRow[]; columns: TableBlock["columns"]; id: string; first: string; span: number;
  sticky: boolean; pick: RowPick | null; previouslySent: boolean;
}) {
  const { externalResources } = useContext(RenderCapabilities);
  const rowNumber = rows.indexOf(row) + 1;
  const details = useInfo({ info: row.info, title: row.infoTitle ?? first, id });
  const tap = (e: MouseEvent) => {
    if ((e.target as Element).closest("a, button, input, .hb-pick, .hb-long-cell")) return;
    details.open();
  };
  return (
    <>
      <tr className={details.has ? "hb-table-row-open" : undefined} onClick={details.has ? tap : undefined}>
        {pick && (
          <td className="hb-pick">
            <input type="checkbox" checked={pick.checked} onChange={pick.onChange} aria-label={pick.label} />
          </td>
        )}
        {columns.map((column, ci) => {
          const cell = row.cells[column.id];
          const original = cell?.qualification ?? cell?.text;
          return <td key={column.id} className={cellClass(
            column.align, sticky && ci === 0, wraps(cell?.text ?? "", column.kind),
          )}>
            {column.kind === "sources" ? (
              <span className="hb-table-sources">
                {row.sources.length ? row.sources.map((s, si) => s.label.length > PREVIEW_LIMIT ? (
                  <LongCell key={si} text={s.label} href={externalResources ? s.url : undefined}
                    location={`row ${rowNumber}, ${column.label}, source ${si + 1}`} />
                ) : externalResources && s.url ? (
                  <a key={si} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
                ) : <span key={si}>{s.label}</span>
                ) : <span className="hb-table-empty">{shownCell(undefined, column)}</span>}
              </span>
            ) : original && original.length > PREVIEW_LIMIT ? (
              <>
                {shownCell(cell, column) !== original && <span>{shownCell(cell, column)}</span>}
                <LongCell text={original} location={`row ${rowNumber}, ${column.label}`}
                  href={externalResources && column.kind === "link" ? cell.url : undefined} />
              </>
            ) : column.kind === "bar" ? (
              <span className="hb-table-bar">
                <span className="hb-table-bar-fill"
                  style={{ width: `${Math.min(100, Math.max(0, ((cell?.value ?? 0) / (column.max ?? Math.max(1, ...rows.map((r) => r.cells[column.id]?.value ?? 0)))) * 100))}%` }} />
                <span className="hb-table-bar-value">{shownCell(cell, column)}</span>
              </span>
            ) : column.kind === "badge" ? (
              <span className={`hb-chip hb-chip-${cell?.tone ?? column.tone ?? "plain"}`}>
                {shownCell(cell, column)}
              </span>
            ) : column.kind === "link" && externalResources && cell?.url ? (
              <a href={cell.url} target="_blank" rel="noreferrer">{shownCell(cell, column)}</a>
            ) : (
              <span>{shownCell(cell, column)}</span>
            )}
            {ci === 0 && previouslySent && (
              <span
                className="hb-chip hb-chip-good hb-table-previously-sent"
                role="img"
                aria-label={`Previously sent row ${first || `#${rows.indexOf(row) + 1}`}`}
                title="Previously sent"
              >
                {" ✓ Sent"}
              </span>
            )}
            {ci === 0 && row.sources.length > 0 && column.kind !== "sources" && (
              <span className="hb-table-source-hint" aria-label={`Sources: ${row.sources.map((s) => s.label).join(", ")}`}>•</span>
            )}
            {ci === 0 && details.mark}
          </td>;
        })}
      </tr>
      {details.peek && <tr className="hb-info-peek-row"><td colSpan={span}>{details.peek}</td></tr>}
    </>
  );
}
