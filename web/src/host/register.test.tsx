import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { registerBlocksTag, type TagRenderProps } from "./register";

afterEach(cleanup);

function setup(restImpl: (path: string, init?: { method?: string; body?: unknown; sessionId?: string }) => Promise<unknown>) {
  const rest = vi.fn(restImpl);
  let renderTag: ((props: TagRenderProps) => ReactNode) | undefined;
  registerBlocksTag(
    {
      rest,
      register(entry) {
        if (entry.id === "hermes-genui-tag") renderTag = entry.data.render;
      },
    },
    {
      area: "transcript-directive",
      sendIn: () => async () => "sent",
      fillIn: () => () => {},
    },
  );
  return { rest, renderTag: renderTag! };
}

describe("registerBlocksTag REST scoping (#126)", () => {
  it("passes the directive sessionId on board load and checklist state reads/saves", async () => {
    const { rest, renderTag } = setup(async (path) => {
      if (path === "/blocks/bfd85b67?portable=1") {
        return {
          blocks: [
            {
              type: "checklist",
              title: "Deploy",
              items: [{ text: "Restart desktop" }],
            },
          ],
        };
      }
      if (path === "/blocks/bfd85b67/state") return { state: {} };
      return {};
    });

    render(<>{renderTag({ attrs: { id: "bfd85b67" }, sessionId: "sess-omarchy", streaming: false })}</>);

    const box = await screen.findByRole("checkbox", { name: "Restart desktop" });
    // The load of the CURRENT board carries the portable flag (core/portable-zip.md); the session routing and
    // the one-ask shape are unchanged, and the door answers the very same request it always answered.
    expect(rest).toHaveBeenCalledWith("/blocks/bfd85b67?portable=1", { sessionId: "sess-omarchy" });
    expect(rest).toHaveBeenCalledWith("/blocks/bfd85b67/state", { sessionId: "sess-omarchy" });

    fireEvent.click(box);
    await waitFor(() =>
      expect(rest).toHaveBeenCalledWith(
        "/blocks/bfd85b67/state",
        expect.objectContaining({ method: "PUT", sessionId: "sess-omarchy" }),
      ),
    );
  });

  it("routes two boards shown side by side to their respective sessionIds", async () => {
    const { rest, renderTag } = setup(async (path) => ({
      blocks: [{ type: "heading", text: path.endsWith("a1b2c3d4?portable=1") ? "Remote board" : "Local board" }],
    }));

    render(
      <>
        {renderTag({ attrs: { id: "a1b2c3d4" }, sessionId: "sess-homelab", streaming: false })}
        {renderTag({ attrs: { id: "e5f60718" }, sessionId: "sess-omarchy", streaming: false })}
      </>,
    );

    expect(await screen.findByText("Remote board")).toBeTruthy();
    expect(await screen.findByText("Local board")).toBeTruthy();
    expect(rest).toHaveBeenCalledWith("/blocks/a1b2c3d4?portable=1", { sessionId: "sess-homelab" });
    expect(rest).toHaveBeenCalledWith("/blocks/e5f60718?portable=1", { sessionId: "sess-omarchy" });
  });

  it("keeps the same REST function for a chat across re-renders, and a separate one per chat", () => {
    const { renderTag } = setup(async () => ({ blocks: [] }));
    const restOf = (sessionId?: string) =>
      (renderTag({ attrs: { id: "bfd85b67" }, sessionId, streaming: false }) as { props: { value: { rest: unknown } } })
        .props.value.rest;
    expect(restOf("sess-a")).toBe(restOf("sess-a"));
    expect(restOf(undefined)).toBe(restOf(undefined));
    expect(restOf("sess-a")).not.toBe(restOf("sess-b"));
  });

  it("leaves init omitted when an older host passes no sessionId", async () => {
    const { rest, renderTag } = setup(async () => ({
      blocks: [{ type: "heading", text: "Legacy host" }],
    }));

    render(<>{renderTag({ attrs: { id: "12345678" }, streaming: false })}</>);

    expect(await screen.findByText("Legacy host")).toBeTruthy();
    expect(rest).toHaveBeenCalledWith("/blocks/12345678", undefined);
  });

  // The portable binding (core/portable-zip.md): the ?portable=1 ask rides the CURRENT board's own load —
  // no second request — and the ref the door answers with opens the ZIP item in the board menu, scoped to
  // the chat. An older door that ignores the query answers the same load shape without a ref: nothing is
  // offered, nothing else changes.
  it("a ref answered to ?portable=1 opens the Portable report (.zip) item, chat-scoped", async () => {
    const REF = "a1b2c3d4".repeat(8);
    const { renderTag } = setup(async (path) => {
      if (path === "/blocks/bfd85b67?portable=1") {
        return { blocks: [{ type: "heading", text: "Scoped" }], stored: { blocks: [{ type: "heading", text: "Scoped" }] }, portable_ref: REF };
      }
      return {};
    });

    render(<>{renderTag({ attrs: { id: "bfd85b67" }, sessionId: "sess-omarchy", streaming: false })}</>);

    await screen.findByText("Scoped");
    fireEvent.click(document.querySelector(".hb-export")!);
    const names = await waitFor(() => {
      const items = [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')];
      if (items.length < 3) throw new Error("menu not open");
      return items.map((b) => b.textContent);
    });
    expect(names).toEqual(["Markdown", "JSON", "Portable report (.zip)"]);
  });

  it("an old door that ignores ?portable=1 draws the board and offers no ZIP item", async () => {
    const { rest, renderTag } = setup(async (path) => {
      if (path === "/blocks/bfd85b67?portable=1") {
        return { blocks: [{ type: "heading", text: "Old door" }], stored: { blocks: [{ type: "heading", text: "Old door" }] } };
      }
      return {};
    });

    render(<>{renderTag({ attrs: { id: "bfd85b67" }, sessionId: "sess-omarchy", streaming: false })}</>);

    await screen.findByText("Old door");
    expect(rest).toHaveBeenCalledWith("/blocks/bfd85b67?portable=1", { sessionId: "sess-omarchy" });
    fireEvent.click(document.querySelector(".hb-export")!);
    const names = await waitFor(() => {
      const items = [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')];
      if (items.length < 2) throw new Error("menu not open");
      return items.map((b) => b.textContent);
    });
    expect(names).toEqual(["Markdown", "JSON"]);
  });
});
