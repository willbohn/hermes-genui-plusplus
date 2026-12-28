// The portable report's ONE ask (GET /blocks/{id}/portable?version=N&ref=R) is answered over the SDK's
// JSON channel as { ref, version, zip: base64, size: decoded bytes, warnings }. Nothing is ever written
// from a guess: the answer must name the exact ref and version this drawing asked with, its base64 is
// bounded BEFORE atob, the decoded byte length must match the stated size and stay within 1 MiB, and the
// bytes must begin with a local-file header and end in a COMPLETE end-of-central-directory record. Every
// failure is a word, not a throw — and every word says what was NOT saved (core/portable-zip.md).
import { describe, expect, it } from "vitest";
import {
  PORTABLE_MAX_BYTES, PORTABLE_REF, parsePortableAnswer, portableWord, readPortableRef,
} from "./portable";

const REF = "a1b2c3d4".repeat(8);

const EOCD = [0x50, 0x4b, 0x05, 0x06];
/** Transfer framing only. Chromium tests open real archives from the Python writer. */
function zipBytes(payload = "report.md", commentLen = 0): Uint8Array {
  const body = new TextEncoder().encode(payload);
  const comment = new TextEncoder().encode("c".repeat(commentLen));
  const out = new Uint8Array(4 + body.length + 22 + comment.length);
  out.set([0x50, 0x4b, 0x03, 0x04], 0);
  out.set(body, 4);
  out.set(EOCD, 4 + body.length);
  const at = 4 + body.length;
  out[at + 20] = commentLen & 0xff;
  out[at + 21] = (commentLen >> 8) & 0xff;
  out.set(comment, at + 22);
  return out;
}
function b64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(binary);
}

const GOOD = (zip: string, size: unknown, warnings: unknown = [], ref: unknown = REF, version: unknown = 1) =>
  ({ ref, version, zip, size, warnings });
const ok = (bytes: Uint8Array) => expect(parsePortableAnswer(GOOD(b64(bytes), bytes.length), { ref: REF, version: 1 }))
  .toEqual({ ok: true, bytes, warnings: [] });

describe("readPortableRef", () => {
  it("takes exactly 64 lowercase hex characters and nothing else", () => {
    expect(readPortableRef(REF)).toBe(REF);
    expect(readPortableRef(REF.toUpperCase())).toBeNull();   // the contract says lowercase
    expect(readPortableRef("a".repeat(63))).toBeNull();      // short
    expect(readPortableRef("a".repeat(65))).toBeNull();      // long
    expect(readPortableRef("g".repeat(64))).toBeNull();      // not hex
    expect(readPortableRef(undefined)).toBeNull();           // an old server says nothing
    expect(readPortableRef(42)).toBeNull();
  });
  it("the accepted shape is the pattern the check exports", () => {
    expect(PORTABLE_REF.test(REF)).toBe(true);
  });
});

describe("parsePortableAnswer — a whole answer", () => {
  it("decodes the ZIP it names, ref and version matching the ask", () => ok(zipBytes()));
  it("rides the warnings through untouched", () => {
    const bytes = zipBytes("x");
    const parsed = parsePortableAnswer(GOOD(b64(bytes), bytes.length, ["Graph detached"]), { ref: REF, version: 1 });
    expect(parsed).toEqual({ ok: true, bytes, warnings: ["Graph detached"] });
  });
  it("an EOCD that carries a comment is still complete", () => {
    const bytes = zipBytes("x", 7);
    const parsed = parsePortableAnswer(GOOD(b64(bytes), bytes.length), { ref: REF, version: 1 });
    expect(parsed).toEqual({ ok: true, bytes, warnings: [] });
  });
});

describe("parsePortableAnswer — nothing may be saved from a wrong answer", () => {
  it("an error field is a refusal", () => {
    expect(parsePortableAnswer({ error: "not yours" }, { ref: REF, version: 1 })).toEqual({ ok: false, code: "refused" });
  });
  it("a ref that is not the one asked for is dropped — identity first", () => {
    expect(parsePortableAnswer(GOOD(b64(zipBytes()), zipBytes().length, [], "b".repeat(64)), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "ref" });
  });
  it("a version that is not the one on screen is dropped", () => {
    const bytes = zipBytes();
    expect(parsePortableAnswer(GOOD(b64(bytes), bytes.length, [], REF, 2), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "version" });
  });
  it("the answer must be an object of the agreed shape", () => {
    expect(parsePortableAnswer(null, { ref: REF, version: 1 })).toEqual({ ok: false, code: "shape" });
    expect(parsePortableAnswer("zip bytes", { ref: REF, version: 1 })).toEqual({ ok: false, code: "shape" });
    expect(parsePortableAnswer({ ref: REF }, { ref: REF, version: 1 })).toEqual({ ok: false, code: "version" });
    expect(parsePortableAnswer(GOOD(b64(zipBytes()), zipBytes().length, "not a list"), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "shape" });
    expect(parsePortableAnswer(GOOD(b64(zipBytes()), zipBytes().length, [1]), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "shape" });
  });
  it("base64 is checked for shape and bounded BEFORE atob", () => {
    const bytes = zipBytes();
    expect(parsePortableAnswer(GOOD("not+b64!", bytes.length), { ref: REF, version: 1 })).toEqual({ ok: false, code: "zip" });
    expect(parsePortableAnswer(GOOD(b64(bytes).slice(0, -1), bytes.length), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "zip" });                       // length not a multiple of 4
    const big = new Uint8Array(PORTABLE_MAX_BYTES + 1);            // one byte over the cap, never decoded
    expect(parsePortableAnswer(GOOD(b64(big), big.length), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "oversize" });
  });
  it("the stated size must be a positive whole number of decoded bytes", () => {
    const bytes = zipBytes();
    expect(parsePortableAnswer(GOOD(b64(bytes), bytes.length + 1), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "size" });                      // stated size ≠ decoded bytes
    expect(parsePortableAnswer(GOOD(b64(bytes), 1.5), { ref: REF, version: 1 })).toEqual({ ok: false, code: "size" });
    expect(parsePortableAnswer(GOOD(b64(bytes), 0), { ref: REF, version: 1 })).toEqual({ ok: false, code: "size" });
    expect(parsePortableAnswer(GOOD(b64(bytes), "22"), { ref: REF, version: 1 })).toEqual({ ok: false, code: "size" });
  });
  it("bytes that do not begin with a local-file header are not a ZIP", () => {
    const bytes = new TextEncoder().encode("MZ not a zip at all............");
    expect(parsePortableAnswer(GOOD(b64(bytes), bytes.length), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "magic" });
  });
  it("a ZIP whose end-of-central-directory is cut off arrives truncated", () => {
    const whole = zipBytes("report.md", 0);
    const cut = whole.slice(0, whole.length - 6);                 // mid-EOCD
    expect(parsePortableAnswer(GOOD(b64(cut), cut.length), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "eocd" });
    const shortest = whole.slice(0, whole.length - 22);           // EOCD gone entirely
    expect(parsePortableAnswer(GOOD(b64(shortest), shortest.length), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "eocd" });
  });
  it("an EOCD whose comment length runs past the end arrives truncated", () => {
    const bytes = zipBytes("report.md", 0);
    // A length the file does not hold: the field says 300 comment bytes, the file carries none.
    bytes[bytes.length - 2] = 300 & 0xff;
    bytes[bytes.length - 1] = (300 >> 8) & 0xff;
    expect(parsePortableAnswer(GOOD(b64(bytes), bytes.length), { ref: REF, version: 1 }))
      .toEqual({ ok: false, code: "eocd" });
  });
  it("exactly one mebibyte is allowed", () => {
    // Avoid a million recursive matcher calls while still comparing every byte.
    const body = new Uint8Array(PORTABLE_MAX_BYTES - 26).fill(0x41);
    const out = new Uint8Array(PORTABLE_MAX_BYTES);
    out.set([0x50, 0x4b, 0x03, 0x04], 0);
    out.set(body, 4);
    out.set(EOCD, PORTABLE_MAX_BYTES - 22);
    const parsed = parsePortableAnswer(GOOD(b64(out), out.length), { ref: REF, version: 1 });
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(parsed.bytes.length).toBe(out.length);
      expect(parsed.bytes.every((byte, i) => byte === out[i])).toBe(true);
      expect(parsed.warnings).toEqual([]);
    }
  });
});

describe("portableWord — the word says what was NOT saved and offers the way back", () => {
  it("every code has a word, and every word admits nothing was saved", () => {
    for (const code of ["refused", "shape", "ref", "version", "zip", "size", "oversize", "magic", "eocd"] as const) {
      const word = portableWord(code);
      expect(word.length).toBeGreaterThan(10);
      expect(word.toLowerCase()).toContain("nothing was saved");
    }
  });
  it("the oversize word names the limit, the others offer a retry", () => {
    expect(portableWord("oversize")).toContain("MiB");
    expect(portableWord("refused")).toContain("try again");
    expect(portableWord("eocd")).toContain("truncated");
    expect(portableWord("magic")).toContain("not a ZIP");
  });
});
