import { z } from "zod";

// ── Hooks ──────────────────────────────────────────────────────────
// Active hooks are schema-enforced; future hooks are accepted via passthrough().
// ────────────────────────────────────────────────────────────────────
export const HooksSchema = z
  .object({
    s1_install_advisor: z.boolean().default(true),
    s3_sensitive_info_guard: z.boolean().default(true),
    s4_git_guardian: z.boolean().default(true),
    s7_verbosity_terminator: z.boolean().default(true),
  })
  .passthrough();

// ── Preferences ────────────────────────────────────────────────────
export const PreferencesSchema = z.object({
  style: z.enum(["concise", "thorough", "adaptive"]).default("concise"),
  language: z.enum(["zh-CN", "en", "auto"]).default("auto"),
  pace: z.enum(["confirm-first", "act-first"]).default("confirm-first"),
});

// ── Attribution ────────────────────────────────────────────────────
export const AttributionSchema = z.object({
  mention_in_output: z.boolean().default(false),
  show_on_uninstall: z.boolean().default(true),
});

// ── Env ────────────────────────────────────────────────────────────
export const EnvSchema = z.enum(["dev", "staging", "prod"]).default("dev");

// ── Scope ──────────────────────────────────────────────────────────
export const ScopeSchema = z.enum(["personal", "team", "org"]).default("personal");

// ── Behavior ───────────────────────────────────────────────────────
export const BehaviorSchema = z.object({
  precedence_over: z.array(z.string()).default(["AGENTS.md", "CLAUDE.md"]),
});

// ── Top-level BoundaryConfig ───────────────────────────────────────
export const BoundaryConfigSchema = z
  .object({
    version: z.literal(1).default(1),
    hooks: HooksSchema.default({}),
    preferences: PreferencesSchema.default({}),
    attribution: AttributionSchema.default({}),
    env: EnvSchema.default("dev"),
    scope: ScopeSchema.default("personal"),
    behavior: BehaviorSchema.default({}),
  })
  .passthrough();

// ── TS types ───────────────────────────────────────────────────────
export type BoundaryConfig = z.infer<typeof BoundaryConfigSchema>;
export type Hooks = z.infer<typeof HooksSchema>;
export type Preferences = z.infer<typeof PreferencesSchema>;
export type Attribution = z.infer<typeof AttributionSchema>;
export type Env = z.infer<typeof EnvSchema>;
export type Scope = z.infer<typeof ScopeSchema>;
export type Behavior = z.infer<typeof BehaviorSchema>;
