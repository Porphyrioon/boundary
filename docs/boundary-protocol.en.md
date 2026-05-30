# `.边界` Configuration Protocol v0.1

> English specification. 中文版见 [边界-protocol.zh-CN.md](./边界-protocol.zh-CN.md).

---

## Overview

`.边界` is a YAML configuration file placed at the project root (alongside `.gitignore` and `AGENTS.md`). It controls Agent behavior **at the workspace boundary**.

Design principles:

- **Zero-config startup** — an empty or missing file falls back to safe defaults; the MCP server always starts.
- **Strict validation** — typos like `style: "wrong"` fail at parse time rather than silently misbehaving.
- **Forward-compatible** — unknown fields are preserved via `passthrough()`, so schema upgrades never lose user data.

---

## File Roles

| File | Purpose | Git-tracked |
|------|---------|-------------|
| `.边界` | User configuration (hand-written, stable) | ✅ yes |
| `.边界.lock` | Runtime state (hook counters, last-triggered timestamps) | ❌ gitignore |

`.边界.lock` is auto-maintained by the Boundary MCP server at runtime. Its structure looks like:

```json
{
  "version": 1,
  "stats": {
    "s7_triggers": 47,
    "tokens_saved_estimate": 9400,
    "last_triggered_at": "2026-05-29T12:34:56Z"
  }
}
```

It is JSON, not YAML (frequent read/write favors speed). Its schema is out of scope for v0.1.

---

## Field Reference

### `version` (required, must be `1`)

File format version. Used for compatibility migration when the schema evolves.

```yaml
version: 1
```

### `hooks` (optional, defaults to `s7_verbosity_terminator: true`)

Hook toggles. v0.1 implements only S7 (Verbosity Terminator); the rest are reserved.

```yaml
hooks:
  s7_verbosity_terminator: true   # only v0.1 implementation

  # Planned (names not yet final — will not ship before finalization):
  # s1_install_advisor: false
  # s3_sensitive_info_guard: false
  # s4_git_guardian: false

  # S2 / S5 / S6 — still in design phase
```

### `preferences` (optional)

| Field | Type | Default | Options |
|-------|------|---------|---------|
| `style` | string | `"concise"` | `concise` / `thorough` / `adaptive` |
| `language` | string | `"auto"` | `zh-CN` / `en` / `auto` |
| `pace` | string | `"confirm-first"` | `confirm-first` / `act-first` |

```yaml
preferences:
  style: concise
  language: en
  pace: confirm-first
```

- **style** — `concise` = short replies; `thorough` = detailed explanations; `adaptive` = auto-adjust by complexity.
- **language** — `auto` = follow the user's input language.
- **pace** — `confirm-first` = ask before acting; `act-first` = execute small ops directly.

### `attribution` (optional)

| Field | Type | Default |
|-------|------|---------|
| `mention_in_output` | boolean | `false` |
| `show_on_uninstall` | boolean | `true` |

```yaml
attribution:
  mention_in_output: false
  show_on_uninstall: true
```

### `env` (optional)

Runtime environment label.

```yaml
env: dev   # dev | staging | prod
```

### `scope` (optional)

Configuration scope.

```yaml
scope: personal   # personal | team | org
```

### `behavior` (optional)

Agent behavioral controls.

| Field | Type | Default |
|-------|------|---------|
| `precedence_over` | string[] | `["AGENTS.md", "CLAUDE.md"]` |

```yaml
behavior:
  precedence_over:
    - AGENTS.md
    - CLAUDE.md
```

When `.边界` conflicts with any file in this list, `.边界` takes precedence.

---

## Examples

### Minimal

```yaml
version: 1
```

### Typical Personal Developer

```yaml
version: 1

hooks:
  s7_verbosity_terminator: true

preferences:
  style: concise
  language: en
  pace: confirm-first

env: dev
scope: personal
```

### Team Config

```yaml
version: 1

hooks:
  s7_verbosity_terminator: true

preferences:
  style: thorough
  language: en
  pace: confirm-first

attribution:
  mention_in_output: true

env: dev
scope: team
```

---

## TypeScript Types

```typescript
interface BoundaryConfig {
  version: 1;
  hooks: {
    s7_verbosity_terminator: boolean;
    [key: string]: unknown;       // passthrough: future hooks
  };
  preferences: {
    style: "concise" | "thorough" | "adaptive";
    language: "zh-CN" | "en" | "auto";
    pace: "confirm-first" | "act-first";
  };
  attribution: {
    mention_in_output: boolean;
    show_on_uninstall: boolean;
  };
  env: "dev" | "staging" | "prod";
  scope: "personal" | "team" | "org";
  behavior: {
    precedence_over: string[];
  };
  [key: string]: unknown;         // passthrough: user-defined fields
}
```
