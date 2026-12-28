// Check the SDK response against the current drawing before starting a download. The client checks
// transfer size and ZIP framing, not member contents. Only the server builds the archive.
export const PORTABLE_REF = /^[0-9a-f]{64}$/;

export const PORTABLE_MAX_BYTES = 1_048_576;

const LOCAL_MAGIC = [0x50, 0x4b, 0x03, 0x04];   // "PK\x03\x04"
const EOCD_MAGIC = [0x50, 0x4b, 0x05, 0x06];    // "PK\x05\x06"
const EOCD_LEN = 22;
// The EOCD record sits, whole, in the file's tail: 22 bytes plus a comment of at most 65,535.
const EOCD_WINDOW = EOCD_LEN + 0xffff;

/** The ref a load may carry, or null: anything else — uppercase, wrong length, not a string — is no ref. */
export function readPortableRef(value: unknown): string | null {
  return typeof value === "string" && PORTABLE_REF.test(value) ? value : null;
}

/** The shape the act asked with: the ref this drawing holds and the version the screen is. */
export type PortableExpect = { ref: string; version: number };

export type PortableCode =
  | "refused" | "shape" | "ref" | "version" | "zip" | "size" | "oversize" | "magic" | "eocd";

export type PortableParse =
  | { ok: true; bytes: Uint8Array<ArrayBuffer>; warnings: string[] }
  | { ok: false; code: PortableCode };

const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/;
// The longest base64 a within-cap ZIP can be: 4 characters per 3 bytes, plus up to two padding signs.
const B64_MAX = 4 * Math.ceil(PORTABLE_MAX_BYTES / 3);

/** Validate one answer against the ask. Returns the decoded bytes and the warnings verbatim, or a code —
 *  never a throw, never a guess, and never bytes that were not checked whole. */
export function parsePortableAnswer(answer: unknown, expect: PortableExpect): PortableParse {
  if (answer === null || typeof answer !== "object" || Array.isArray(answer)) return { ok: false, code: "shape" };
  if ("error" in answer) return { ok: false, code: "refused" };
  const said = answer as Record<string, unknown>;
  if (typeof said.ref !== "string" || said.ref !== expect.ref) return { ok: false, code: "ref" };
  if (typeof said.version !== "number" || !Number.isInteger(said.version) || said.version !== expect.version) {
    return { ok: false, code: "version" };
  }
  if (!Array.isArray(said.warnings) || said.warnings.some((w) => typeof w !== "string")) {
    return { ok: false, code: "shape" };
  }
  const zip = said.zip;
  if (typeof zip !== "string" || !zip.length || zip.length % 4 !== 0) {
    return { ok: false, code: "zip" };
  }
  const size = said.size;
  if (typeof size !== "number" || !Number.isInteger(size) || size <= 0) return { ok: false, code: "size" };
  if (size > PORTABLE_MAX_BYTES || zip.length > B64_MAX) return { ok: false, code: "oversize" };
  if (!BASE64.test(zip)) return { ok: false, code: "zip" };
  const padding = zip.endsWith("==") ? 2 : zip.endsWith("=") ? 1 : 0;
  if (zip.length / 4 * 3 - padding !== size) return { ok: false, code: "size" };
  let binary: string;
  try {
    binary = atob(zip);   // only reached bounded and shape-checked
  } catch {
    return { ok: false, code: "zip" };
  }
  if (binary.length !== size) return { ok: false, code: "size" };   // the stated size must be the truth
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  // A ZIP begins with a local-file header...
  if (bytes.length < LOCAL_MAGIC.length || LOCAL_MAGIC.some((b, i) => bytes[i] !== b)) {
    return { ok: false, code: "magic" };
  }
  // ...and ends in a COMPLETE end-of-central-directory record: found in the tail window, and its comment
  // length must close the file exactly — a transfer cut mid-record, or a length that runs past the end,
  // is a truncated archive, never saved.
  const end = bytes.length;
  const from = Math.max(0, end - EOCD_WINDOW);
  for (let i = end - EOCD_LEN; i >= from; i--) {
    if (EOCD_MAGIC.every((b, k) => bytes[i + k] === b)) {
      const commentLen = bytes[i + 20] | (bytes[i + 21] << 8);
      return i + EOCD_LEN + commentLen === end
        ? { ok: true, bytes, warnings: said.warnings as string[] }
        : { ok: false, code: "eocd" };
    }
  }
  return { ok: false, code: "eocd" };
}

/** The reader's word for one code: what was NOT saved, and the way back. Exported so the tests and the
 *  menu speak the same words (host/ExportChrome.test.tsx asserts them verbatim). */
export const PORTABLE_WORDS: Record<PortableCode, string> = {
  refused: "The report was refused. Nothing was saved — try again.",
  shape: "The report did not arrive whole. Nothing was saved — try again.",
  ref: "The report does not match this drawing. Nothing was saved — try again.",
  version: "The report is for another version. Nothing was saved — try again.",
  zip: "The report did not arrive whole. Nothing was saved — try again.",
  size: "The report did not arrive whole. Nothing was saved — try again.",
  oversize: "The report is over the 1 MiB limit. Nothing was saved.",
  magic: "The file is not a ZIP archive. Nothing was saved — try again.",
  eocd: "The ZIP archive arrived truncated. Nothing was saved — try again.",
};

export function portableWord(code: PortableCode): string {
  return PORTABLE_WORDS[code];
}

// Hosts may return a JSON error or reject the request. Never display raw server errors.
export function portableFailure(error: unknown): string {
  if (error && typeof error === "object") {
    const status = "status" in error ? error.status : undefined;
    const reason = "error" in error ? error.error : undefined;
    if (status === 409 || reason === "reopen the current board") {
      return "The board changed. Reopen the current board to export it. Nothing was saved.";
    }
    if (status === 413 || reason === "report too large for download") {
      return "Report too large. Use the local report command. Nothing was saved.";
    }
    if ("error" in error) return portableWord("refused");
  }
  return "The report could not be fetched. Nothing was saved. Reopen the board or use the local report command.";
}
