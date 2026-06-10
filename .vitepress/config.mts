import { defineConfig } from "vitepress"

export default defineConfig({
  title: "World Cup Intelligence API",
  description:
    "Match, market and model intelligence for the FIFA World Cup — REST + MCP, by Machina Sports.",
  lang: "en-US",
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ["meta", { name: "theme-color", content: "#f4623a" }],
    ["meta", { property: "og:title", content: "World Cup Intelligence API — Docs" }],
    [
      "meta",
      {
        property: "og:description",
        content:
          "Ask anything about any match — grounded, source-cited answers over REST and MCP.",
      },
    ],
  ],
  themeConfig: {
    logo: {
      light: "/machina-logo-light.png",
      dark: "/machina-logo-dark.png",
    },
    siteTitle: false,
    nav: [
      { text: "Guide", link: "/guide/quickstart" },
      { text: "REST API", link: "/rest/overview" },
      { text: "MCP", link: "/mcp/overview" },
      { text: "Get an API key", link: "https://machina.gg/world-cup-api" },
    ],
    sidebar: [
      {
        text: "Getting started",
        items: [
          { text: "Quickstart", link: "/guide/quickstart" },
          { text: "Authentication & credits", link: "/guide/authentication" },
          { text: "Errors", link: "/guide/errors" },
        ],
      },
      {
        text: "REST API",
        items: [
          { text: "Overview", link: "/rest/overview" },
          { text: "Match & context", link: "/rest/match-context" },
          { text: "Markets", link: "/rest/markets" },
          { text: "Forecasts & intelligence", link: "/rest/intelligence" },
          { text: "Betting signals (edge)", link: "/rest/edge" },
          { text: "Skills — outcome cards", link: "/rest/skills" },
        ],
      },
      {
        text: "MCP",
        items: [
          { text: "Connect an agent", link: "/mcp/overview" },
          { text: "Tool reference", link: "/mcp/tools" },
        ],
      },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/machina-sports" }],
    footer: {
      message:
        "Informational decision support only — never betting advice or a guaranteed outcome.",
      copyright: "© 2026 Machina Sports · machina.gg",
    },
    search: { provider: "local" },
    outline: { level: [2, 3] },
  },
})
