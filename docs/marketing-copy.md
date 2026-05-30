# 边界 / Boundary — Launch Marketing Copy

> Reference copy for #30 launch (GitHub Repo + npm publish).
> Written by Claude as part of task #29.
> Author: pick what fits, edit freely.

---

## Twitter / X (280 char limit)

### EN version 1 — direct

> Made Claude shut up about everything except the answer.
>
> "boundary-mcp" — zero-tool MCP server that strips verbose filler from your AI agent.
>
> Install: 3 lines of JSON. Free, open source, MIT.
>
> github.com/TODO_USER/boundary

### EN version 2 — wallet appeal

> Your AI agent wastes 50–200 tokens per reply on "Sure! Let me help you..." filler.
>
> Boundary is a zero-tool MCP server that stops it.
>
> One hook (v0.1): make your AI start with the answer.
>
> Free, MIT.
>
> github.com/TODO_USER/boundary

### ZH version 1 — 直接

> 让 Claude 闭嘴只说重点。
>
> 边界（boundary-mcp）— 一个零 Tool 的 MCP server，专门撕掉 AI 回答里的废话。
>
> 三行 JSON 装完。免费、开源、MIT。
>
> github.com/TODO_USER/boundary

### ZH version 2 — 钱包视角

> AI Agent 每次回答前的"好的，让我来..."、回答后的"希望对你有帮助！"——每条对话浪费你 50-200 token 的账单。
>
> 边界 v0.1 装一个钩子专治这个。
>
> 免费、MIT。
>
> github.com/TODO_USER/boundary

---

## Hacker News

### Title

`Show HN: Boundary – I made my AI agent shut up about everything except the answer`

### Body

```
Boundary is a zero-tool MCP server that injects strict behavioral
guardrails into AI coding agents (Claude Desktop, Chatbox, Cursor with
MCP, etc.) at session start.

v0.1 ships one hook: S7 Verbosity Terminator. It forbids filler openers
("Sure! Let me help you..."), trailing summaries ("Hope this helps!"),
question restatement, and length-wasting prose. The AI is instructed
to start with the answer and stop when done.

The implementation: it's a 60-line TypeScript MCP server. It registers
zero tools. On the MCP initialize handshake, it returns the hook
instructions via the `instructions` field. That's the entire product.
No service, no database, no telemetry, no account.

Why this matters: a typical AI agent reply tacks on 50-200 useless
tokens per turn. Across heavy use, that's measurable money in API
costs and measurable time you spend skimming past.

Future hooks (not in v0.1): security-leak protection, install advisor
for sketchy npm packages, Git safety net for `.env` and force-pushes
to main. The plan is to keep all of it zero-tool (instructions-only)
or graceful degradation (one tool only when necessary, like a "stop
this commit" gate).

Install:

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

Repo + docs: https://github.com/TODO_USER/boundary

Compatibility is honestly variable — Claude Sonnet honors instructions
strongly, Cursor with MCP varies, some clients don't honor MCP
`instructions` at all. There's a compatibility table in the README.

License: MIT.

Looking for feedback on the hook design especially — what other
behaviors does your AI do that drive you nuts?
```

---

## 知乎（Chinese long-form post）

### 标题

`让 Claude / Cursor 闭嘴：我做了一个零 Tool 的 MCP server 强制 AI 不讲废话`

### 正文

```
直说：我受不了 AI Agent 每次回答前后的废话了。

"好的！让我来帮你..."
"以上就是完整解答。"
"如果还有任何问题随时问我！"

每次 50-200 个废 token。一个月几千次对话 + 海外 API 的价格 + 你的注意力。
这是被忽视的隐性税。

我做了个产品叫 "边界 / Boundary"，干一件事：装上后 AI 闭嘴只说重点。

技术上是个 60 行 TypeScript 的 MCP server。零 Tool。它只在 MCP 协议
初始化握手时，往 AI 客户端注入一段 instructions（"禁止填充开场白、禁止
收尾总结、禁止重述问题、禁止废话铺垫"）。AI 客户端把这段当成 system
prompt 的一部分。结束。没了。

不联网，不存数据，不要账号，不要订阅。免费。MIT 开源。

为什么不用 AGENTS.md / .cursorrules / CLAUDE.md 写规则？因为：
1. 95% 的用户根本不写
2. 写了一份不会跨工具用（.cursorrules 是 Cursor 专有的）
3. 写了的人也很少持续维护

边界是 MCP 标准接口，理论上任何支持 MCP 的客户端都能用：
Claude Desktop、Chatbox、装了 MCP 的 Cursor，等等。

实际遵守率有差异，README 里有诚实的兼容性表格。
Claude Sonnet 严格遵守，部分客户端可能完全不读 instructions。
这个我没法控，是协议层的问题。

v0.1 只装了一个钩子 S7（废话终结者）。后续计划：

- S1 安装顾问：npm/pip 装陌生包前查下载量警告
- S3 敏感信息守门：阻止把密钥贴进对话
- S4 Git 守门：拒绝 commit .env、阻止 force-push main
- 等等

GitHub: https://github.com/TODO_USER/boundary
npm: boundary-mcp

装法（Claude Desktop 配置文件加几行）：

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

欢迎提 Issue，特别是你的 AI 还做了什么烦死人的事，可能下个钩子就治它。
```

---

## Show HN comments / FAQ preemptive (Reddit r/LocalLLaMA likely similar)

### Q: Why is this an MCP server and not just AGENTS.md?

Because:

1. AGENTS.md is project-local; users have to write it themselves; most don't.
2. AGENTS.md isn't cross-tool — Cursor uses `.cursorrules`, Claude Code uses `CLAUDE.md`, OpenCode has its own.
3. Boundary ships maintained, opinionated defaults users don't have to think about.

The cost: instructions live in the MCP server, not the repo. So you can't customize per-project via boundary alone (yet — `.边界` file lets you toggle hooks per project).

### Q: How is this not just a snake-oil "prompt engineering trick"?

It is prompt engineering. We're not claiming RLHF-level alignment. We're claiming: a focused, well-written system prompt addendum that addresses a known pain point in current AI agent behavior.

Effectiveness varies by client + model. The README has an honest compatibility table.

### Q: What about Claude's own "be concise" system prompt?

Claude has good defaults. Boundary tightens them further and standardizes across clients. If you're 100% happy with Claude default verbosity, you don't need Boundary. Many people aren't.

### Q: Doesn't this break safety guardrails / sycophancy that's there for a reason?

No. The S7 hook explicitly preserves: safety-critical warnings, explicit "explain in detail" requests, disambiguation when the question is ambiguous. It strips filler, not substance.

### Q: Source closed/open?

Fully open. MIT. https://github.com/TODO_USER/boundary

### Q: Why "边界 (Boundary)"?

Because the product is about drawing a line between *answer* and *not-answer*. The Chinese name 边界 is intentional — the founder is Chinese, the product is bilingual.

---

## V0.1 launch checklist (for #30)

- [ ] Replace all `TODO_GITHUB_USERNAME` placeholders in README, package.json, marketing copy
- [ ] Replace `TODO_HOLDER_NAME` in LICENSE
- [ ] Replace `TODO_USER` in marketing copy with actual handle
- [ ] Decide: HN post timing (Tue/Wed/Thu morning US time has highest visibility)
- [ ] Tweet thread to accompany the post
- [ ] Pin a "v0.1 launch" issue in GitHub repo for feedback
- [ ] Optionally: schedule 知乎 post separately (Chinese audience peak ≠ HN peak)

---

*Marketing copy by Claude as task #29. Edit freely.*
