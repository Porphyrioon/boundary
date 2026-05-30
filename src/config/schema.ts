import { z } from "zod";

// ── Hooks ──────────────────────────────────────────────────────────
// v0.1 only validates s7_verbosity_terminator.
// Future hooks are accepted via passthrough() but not schema-enforced.
//
// 计划中（命名最终化前不会落地）：
//   s1_install_advisor
//   s3_sensitive_info_guard
//   s4_git_guardian
// S2 / S5 / S6 待设计阶段命名
// ────────────────────────────────────────────────────────────────────
export const HooksSchema = z
  .object({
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
