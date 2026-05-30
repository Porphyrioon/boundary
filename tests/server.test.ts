import { describe, expect, it } from "vitest";
import { createServer, listPrompts, listResources, listTools } from "../src/index.js";

describe("Boundary MCP server", () => {
  it("starts without errors", async () => {
    const server = await createServer();
    expect(server).toBeDefined();
  });

  it("registers zero tools, resources, and prompts", () => {
    expect(listTools()).toEqual({ tools: [] });
    expect(listResources()).toEqual({ resources: [] });
    expect(listPrompts()).toEqual({ prompts: [] });
  });
});
