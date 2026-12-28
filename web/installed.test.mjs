// Exercise the shipped entry, not just registerBlocksTag. Record every claim before a host could deduplicate it.
import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import plugin from "../desktop/plugin.js";

it("claims the legacy blocks directive once and draws the referenced board", async () => {
  const register = vi.fn();
  const rest = vi.fn(async (path) => path === "/blocks/a1b2c3d4?portable=1"
    ? { blocks: [{ type: "heading", text: "Sample report" }] }
    : {});
  expect(plugin.id).toBe("hermes-genui");
  plugin.register({ register, rest, setInterval: vi.fn() });
  const claims = register.mock.calls.map(([entry]) => entry).filter((entry) => entry.area === "transcript-directive");
  expect(claims.map((entry) => entry.data.name)).toEqual(["blocks"]);
  render(claims[0].data.render({ attrs: { id: "a1b2c3d4" }, sessionId: "sample", streaming: false }));
  expect(await screen.findByText("Sample report")).toBeTruthy();
  expect(rest).toHaveBeenCalledWith("/blocks/a1b2c3d4?portable=1", { sessionId: "sample" });
});
