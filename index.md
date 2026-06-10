---
layout: home

hero:
  name: World Cup Intelligence API
  text: Match, market and model intelligence for the FIFA World Cup
  tagline: Ask anything about any match — get a grounded, source-cited answer you can put on air, publish, show in-app, or feed to your agents. One REST request or one MCP tool call.
  image:
    light: /machina-logo-light.png
    dark: /machina-logo-dark.png
    alt: Machina Sports
  actions:
    - theme: brand
      text: Quickstart
      link: /guide/quickstart
    - theme: alt
      text: REST reference
      link: /rest/overview
    - theme: alt
      text: Use over MCP
      link: /mcp/overview

features:
  - icon: 🧭
    title: Discover & resolve
    details: Fixtures with canonical URNs, plus an identity crosswalk that resolves any provider id or free-text name — "Brazil vs Morocco" just works.
  - icon: 📊
    title: Normalized markets
    details: Kalshi and Polymarket in one shape — search, live order-book depth, price history, movers and cross-venue comparison.
  - icon: 🧠
    title: Forecasts & signals
    details: Dixon-Coles model forecasts, backtests, model-vs-market edges and per-fixture betting signals with fractional-Kelly sizing.
  - icon: 📝
    title: Finished cards
    details: Match previews, recaps, player spotlights, fan pulse and market watch — grounded, source-cited and ready to publish.
  - icon: 🤖
    title: Agent-native (MCP)
    details: 16 read-only MCP tools over SSE with typed errors and natural-language fixture resolution. Works with Claude Code, Cursor and any MCP client.
  - icon: 💳
    title: Prepaid credits
    details: Transparent per-call pricing (1–40 credits). Credits never expire. Free tier with 100 credits — no card required.
---

## At a glance

|  | REST | MCP |
| --- | --- | --- |
| **Base / endpoint** | `https://api.machina.gg/world-cup/v1` | `https://worldcup-mcp.org.machina.gg/sse` |
| **Auth** | `X-Api-Token: <key>` header | same header on the SSE connection |
| **Surface** | 24 endpoints | 16 tools |
| **Free smoke test** | `POST /health` (0 credits) | `worldcup_health` (0 credits) |

Get your API key in the [Machina Studio APIs tab](https://machina.gg/world-cup-api) — the Free tier includes 100 credits, no card required.
