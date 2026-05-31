import type { BoundaryConfig } from "./schema.js";

/**
 * The full default configuration.
 *
 * When an empty YAML `{}` is parsed, every field gets its default value
 * via the Zod `.default()` chain, producing this exact object.
 */
export const DEFAULT_CONFIG: BoundaryConfig = {
  version: 1 as const,
  hooks: {
    s1_install_advisor: true,
    s3_sensitive_info_guard: true,
    s4_git_guardian: true,
    s7_verbosity_terminator: true,
  },
  preferences: {
    style: "concise",
    language: "auto",
    pace: "confirm-first",
  },
  attribution: {
    mention_in_output: false,
    show_on_uninstall: true,
  },
  env: "dev",
  scope: "personal",
  behavior: {
    precedence_over: ["AGENTS.md", "CLAUDE.md"],
  },
};
