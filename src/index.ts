#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  type Prompt,
  type Resource,
  type Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { pathToFileURL } from "url";
import { loadInstructions } from "./load-instructions.js";

const VERSION = "0.1.0";

export function listTools(): { tools: Tool[] } {
  return { tools: [] };
}

export function listResources(): { resources: Resource[] } {
  return { resources: [] };
}

export function listPrompts(): { prompts: Prompt[] } {
  return { prompts: [] };
}

export async function createServer(): Promise<Server> {
  const instructions = await loadInstructions();
  const server = new Server(
    {
      name: "boundary",
      version: VERSION,
    },
    {
      capabilities: {
        tools: {},
        resources: {},
        prompts: {},
      },
      instructions,
    }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => listTools());
  server.setRequestHandler(ListResourcesRequestSchema, async () => listResources());
  server.setRequestHandler(ListPromptsRequestSchema, async () => listPrompts());

  return server;
}

export async function main(): Promise<void> {
  const instructions = await loadInstructions();
  const server = await createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);

  process.stderr.write(
    `[boundary] v${VERSION} started (zero-tool, instructions loaded: ${instructions.length > 0 ? "yes" : "empty"})\n`
  );
}

const entryPoint = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";
if (import.meta.url === entryPoint) {
  await main();
}
