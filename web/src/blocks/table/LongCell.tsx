// Keep preview, expansion and clipboard tied to the same saved string, even across a board refresh.
import { useId, useState } from "react";
import { cutAtWord } from "../../core/fields";

export const PREVIEW_LIMIT = 500;

// cutAtWord avoids broken surrogate pairs. Also keep multi-code-point emoji together where supported.
function preview(text: string): string {
  const shortened = cutAtWord(text, PREVIEW_LIMIT);
  if (!Intl.Segmenter) return shortened;
  const boundary = new Intl.Segmenter().segment(text).containing(shortened.length - 1);
  return boundary ? text.slice(0, boundary.index) + "…" : shortened;
}

type Props = { text: string; location: string; href?: string };

export function LongCell({ text, location, href }: Props) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const shown = open ? text : preview(text);
  const toggle = open ? "Collapse" : "Expand";

  async function copy() {
    setStatus("");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setOpen(true);
      setStatus("Copy unavailable. Select and copy the text below.");
    }
  }

  return (
    <span className="hb-long-cell">
      <span className="hb-cell-tools">
        <button type="button" aria-expanded={open} aria-controls={id} aria-label={`${toggle} cell, ${location}`}
          onClick={() => { setOpen(!open); setStatus(""); }}>{toggle}</button>
        <button type="button" aria-label={`Copy cell, ${location}`} onClick={copy}>Copy</button>
        <span role="status">{status}</span>
      </span>
      <span id={id} className="hb-cell-text">
        {href ? <a href={href} target="_blank" rel="noreferrer">{shown}</a> : shown}
      </span>
    </span>
  );
}
