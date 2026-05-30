# 边界 / Boundary

> 🇨🇳 装上它，AI 不再讲废话。  
> 🇺🇸 Install once. Your AI stops being verbose.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![npm version](https://img.shields.io/badge/npm-v0.1.0-blue)](https://www.npmjs.com/package/boundary-mcp)
[![MCP](https://img.shields.io/badge/MCP-compatible-purple)](https://modelcontextprotocol.io)
[![边界 Protected](https://boundary.dev/badge.svg)](https://boundary.dev)

[English](#english) · [中文](#中文)

---

## English

### What is Boundary?

**Boundary** is a zero-tool MCP server that injects strict behavioral guardrails into your AI coding agent at session start. It's free, open source, and reads as 3 lines of JSON in your AI client config.

- **Zero tools** — Boundary exposes no callable tools. It only injects instructions via the MCP initialize handshake.
- **Zero services** — Runs locally, no network calls, no telemetry by default.
- **Zero data persistence** — No database, no logs.

### Why?

Your AI agent wastes tokens on filler. "Sure! Let me help you..." "Hope this helps!" "Let me know if you need anything else!" Every interaction tacks on 50–200 useless tokens. Across hundreds of sessions, that's real money in API costs and seconds of your attention.

Boundary v0.1 ships one hook to stop this: **S7 Verbosity Terminator**. Install it, watch your AI's output get shorter and sharper. No subscription, no account, no ad.

### Install

#### Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "boundary": {
      "command": "npx",
      "args": ["-y", "boundary-mcp"]
    }
  }
}
```

Restart Claude Desktop. Done.

#### Other MCP-compatible clients

Any client that supports MCP server `instructions` injection will work. Point them at the `boundary-mcp` binary.

### How it works

Boundary is an MCP server that does **only one thing**: when an AI client initializes a session with it, Boundary returns its instructions (the rules in `src/instructions/*.md`) via the MCP `instructions` field. The AI client then uses these as part of its system prompt for the session.

No tools are registered. The AI never calls Boundary. Boundary never sees user data. The whole interaction is a one-shot handshake at session start.

This is by design. It means:
- **No security surface** — Boundary can't be exploited; it doesn't do anything after initialize
- **Cross-tool compatible** — Works with any MCP-compatible client (Claude Desktop, Chatbox, Cursor with MCP support, etc.)
- **Zero performance cost** — One-time string injection, no runtime overhead

### What's in v0.1

One hook:

- **S7 Verbosity Terminator** (`src/instructions/s7-verbosity-terminator.md`) — Forbids filler openers ("Sure!"), trailing summaries ("Hope this helps!"), question restatement, and length-wasting prose. Tells the AI to start with the answer and stop when done.

Future hooks (not in v0.1):
- S1 Install Advisor (refuse to install obscure packages without warning)
- S3 Sensitive Info Guard (block credentials from leaking into chat)
- S4 Git Guardian (refuse to commit `.env`, force-push to main, etc.)
- S2/S5/S6 (TBD)

### Configuration (optional)

Create a `.边界` (or `.boundary`) file in your project root to override defaults:

```yaml
version: 1
hooks:
  s7_verbosity_terminator: true
preferences:
  style: concise
```

Full schema documented in `docs/boundary-protocol.en.md`.

### Compatibility

Boundary works best with clients that fully honor MCP `instructions` injection. Adherence varies by client and underlying model:

| Client | S7 Effectiveness |
|--------|------------------|
| Claude Desktop (Claude Sonnet/Opus) | ★★★★★ |
| Chatbox (most models) | ★★★★ |
| Cursor with MCP | ★★★ |
| Other MCP clients | varies |

We're honest about this. If your AI ignores Boundary entirely, it's likely the client isn't honoring MCP `instructions`. Open an issue.

### License

MIT. See `LICENSE`.

### Project status

v0.1 — Early. The protocol and config schema may change before v1.0. Pin your version.

---

## 中文

### 什么是边界

**边界** 是一个零 Tool 的 MCP server。它在 AI 会话开始时往你的 AI Coding Agent 里注入严格的行为约束。免费、开源，三行 JSON 装完即用。

- **零 Tool** — 不暴露任何可调用的工具，只在 MCP 初始化握手时注入 instructions
- **零服务** — 本机运行，无网络调用，默认无遥测
- **零数据** — 不存数据库，不留日志

### 为什么

你的 AI Agent 每次回答都拖一堆废话。"好的，让我来..." "希望这能帮到你！" "如果还有问题随时问！" 每次 50–200 个无信息 token。一个月几百次对话下来，是几百块的 API 账单 + 注意力损耗。

边界 v0.1 只做一件事：**S7 废话终结者**。装上它，看 AI 的回复变短变利落。无订阅、无账号、无广告。

### 安装

#### Claude Desktop

编辑 `~/Library/Application Support/Claude/claude_desktop_config.json`（macOS）或 `%APPDATA%\Claude\claude_desktop_config.json`（Windows）：

```json
{
  "mcpServers": {
    "boundary": {
      "command": "npx",
      "args": ["-y", "boundary-mcp"]
    }
  }
}
```

重启 Claude Desktop，完事。

#### 其他 MCP 客户端

任何支持 MCP server `instructions` 注入的客户端都行。把它指向 `boundary-mcp` 二进制即可。

### 工作原理

边界是个 MCP server，只做一件事：当 AI 客户端初始化会话时，边界通过 MCP `instructions` 字段返回其指令（`src/instructions/*.md` 的内容）。AI 客户端把这些当 system prompt 的一部分用在整个会话里。

它不注册任何 tool。AI 永远不会调用边界。边界也永远看不到用户数据。整个交互就是会话开始时的一次性握手。

这是刻意设计：
- **零安全攻击面** — 边界不可被攻击，因为初始化后它什么也不做
- **跨工具兼容** — 支持 MCP `instructions` 的客户端都能用（Claude Desktop / Chatbox / 装了 MCP 的 Cursor 等）
- **零运行时开销** — 一次性字符串注入，运行时无消耗

### v0.1 装了什么

一个钩子：

- **S7 废话终结者**（`src/instructions/s7-verbosity-terminator.md`）— 禁止填充开场白（"好的！"）、收尾总结（"希望对你有帮助！"）、重述问题、废话铺垫。让 AI 直接给答案，给完就停。

未来的钩子（不在 v0.1）：
- S1 安装顾问（拒绝不审就装陌生包）
- S3 敏感信息守门人（阻止密钥泄进对话）
- S4 Git 守门人（拒绝 commit `.env`、`force-push` 到 main 等）
- S2 / S5 / S6（待定）

### 配置（可选）

在项目根放 `.边界`（或 `.boundary`）文件覆盖默认：

```yaml
version: 1
hooks:
  s7_verbosity_terminator: true
preferences:
  style: concise
```

完整 schema 见 `docs/边界-protocol.zh-CN.md`。

### 兼容性

边界对完整支持 MCP `instructions` 注入的客户端效果最好。不同客户端 + 不同模型的遵守程度有差异：

| 客户端 | S7 效果 |
|--------|---------|
| Claude Desktop（Claude Sonnet/Opus） | ★★★★★ |
| Chatbox（多数模型） | ★★★★ |
| 装了 MCP 的 Cursor | ★★★ |
| 其他 MCP 客户端 | 视情况 |

我们对此诚实。如果你的 AI 完全无视边界，大概率是客户端没正确处理 MCP `instructions`。欢迎开 Issue。

### 协议

MIT。见 `LICENSE`。

### 项目状态

v0.1——早期。协议和配置 schema 在 v1.0 前可能变动。锁版本用。

---

## 一句话

> **装上它，AI 不再讲废话。Install once. Your AI stops being verbose.**

Built by [@TODO_GITHUB_USERNAME](https://github.com/TODO_GITHUB_USERNAME). Open Issues welcome.
