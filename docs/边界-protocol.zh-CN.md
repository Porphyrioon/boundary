# `.边界` 配置协议 v0.1

> 中文规范。英文版见 [boundary-protocol.en.md](./boundary-protocol.en.md)。

---

## 概述

`.边界` 是一个 YAML 配置文件，放在项目根目录（与 `.gitignore`、`AGENTS.md` 同级），用于控制 Agent 在**工作区边界处**的行为。

设计原则：

- **零配置启动**——空文件或文件不存在时，所有字段回退到安全默认值，MCP server 正常运行。
- **严格校验**——拼写错误的值（如 `style: "wrong"`）在解析阶段就报错，不让坏配置静默生效。
- **向前兼容**——未知字段通过 `passthrough()` 保留，不会因 Schema 升级而丢失用户数据。

---

## 文件分工

| 文件 | 用途 | 是否提交 git |
|------|------|-------------|
| `.边界` | 用户配置（手写、稳定） | ✅ 提交 |
| `.边界.lock` | 运行时状态（钩子计数、最近触发时间） | ❌ gitignore |

`.边界.lock` 由边界 MCP server 在运行时自动维护，结构类似：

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

它是 JSON 不是 YAML（频繁读写优先速度）。它的 schema 不在 v0.1 范围。

---

## 字段规范

### `version`（必填，当前固定 `1`）

文件格式版本。未来 Schema 升级时用于兼容迁移。

```yaml
version: 1
```

### `hooks`（可选，默认 `s7_verbosity_terminator: true`）

钩子开关。v0.1 只实现 S7（废话终结者），其余钩子为预留位。

```yaml
hooks:
  s7_verbosity_terminator: true   # v0.1 唯一实现

  # 计划中（命名最终化前不会落地）：
  # s1_install_advisor: false
  # s3_sensitive_info_guard: false
  # s4_git_guardian: false

  # S2 / S5 / S6 待设计阶段命名
```

### `preferences`（可选）

| 字段 | 类型 | 默认值 | 可选值 |
|------|------|--------|--------|
| `style` | string | `"concise"` | `concise` / `thorough` / `adaptive` |
| `language` | string | `"auto"` | `zh-CN` / `en` / `auto` |
| `pace` | string | `"confirm-first"` | `confirm-first` / `act-first` |

```yaml
preferences:
  style: concise
  language: zh-CN
  pace: confirm-first
```

- **style**：`concise` = 精简回答；`thorough` = 详细解释；`adaptive` = 根据复杂度自动调整。
- **language**：`auto` = 跟随用户输入语言。
- **pace**：`confirm-first` = 执行前需确认；`act-first` = 小操作直接执行。

### `attribution`（可选）

| 字段 | 类型 | 默认值 |
|------|------|--------|
| `mention_in_output` | boolean | `false` |
| `show_on_uninstall` | boolean | `true` |

```yaml
attribution:
  mention_in_output: false
  show_on_uninstall: true
```

### `env`（可选）

运行环境标识。

```yaml
env: dev   # dev | staging | prod
```

### `scope`（可选）

配置作用域。

```yaml
scope: personal   # personal | team | org
```

### `behavior`（可选）

Agent 行为控制。

| 字段 | 类型 | 默认值 |
|------|------|--------|
| `precedence_over` | string[] | `["AGENTS.md", "CLAUDE.md"]` |

```yaml
behavior:
  precedence_over:
    - AGENTS.md
    - CLAUDE.md
```

当 `.边界` 与列表中文件冲突时，`.边界` 优先。

---

## 示例

### 最小配置

```yaml
version: 1
```

### 个人开发者典型

```yaml
version: 1

hooks:
  s7_verbosity_terminator: true

preferences:
  style: concise
  language: zh-CN
  pace: confirm-first

env: dev
scope: personal
```

### 团队配置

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

## 类型定义（TypeScript）

```typescript
interface BoundaryConfig {
  version: 1;
  hooks: {
    s7_verbosity_terminator: boolean;
    [key: string]: unknown;       // passthrough: 未来钩子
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
  [key: string]: unknown;         // passthrough: 用户自定义字段
}
```
