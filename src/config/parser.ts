import { readFileSync, existsSync } from "node:fs";
import { parse as parseYaml } from "yaml";
import { BoundaryConfigSchema, type BoundaryConfig } from "./schema.js";
import { DEFAULT_CONFIG } from "./defaults.js";

/**
 * Load and validate a `.边界` file.
 *
 * @param path  Absolute or relative path to the `.边界` YAML file.
 * @returns     A fully-defaulted, validated BoundaryConfig.
 * @throws      ZodError if the file is structurally invalid (bad enum value, etc.).
 *              File-not-found is NOT caught here — use `loadBoundaryConfigSafe` for that.
 */
export function loadBoundaryConfig(path: string): BoundaryConfig {
  const raw = readFileSync(path, "utf-8");
  const parsed = parseYaml(raw) ?? {};
  return BoundaryConfigSchema.parse(parsed);
}

/**
 * Same as `loadBoundaryConfig`, but never throws.
 *
 * - File missing → returns `DEFAULT_CONFIG` (deep-cloned).
 * - Parse / validation error → also returns `DEFAULT_CONFIG`.
 * - Unknown fields are preserved (`.passthrough()`) but untyped.
 *
 * This is the safe entry-point for production use: "an empty or missing
 * `.边界` should never crash the MCP server."
 */
export function loadBoundaryConfigSafe(path: string): BoundaryConfig {
  if (!existsSync(path)) {
    return structuredClone(DEFAULT_CONFIG);
  }
  try {
    return loadBoundaryConfig(path);
  } catch {
    return structuredClone(DEFAULT_CONFIG);
  }
}
