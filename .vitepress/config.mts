import { defineConfig } from "vitepress"

// PostHog project token ("World Cup API" project, us.posthog.com).
// Client-side tokens are public by design; baked at build time.
const POSTHOG_TOKEN = "phc_AoHZwqVwaBbm2nZTbRyzVtveX8w2pDQ4bVdBVeSSTxvY"

export default defineConfig({
  title: "World Cup Intelligence API",
  description:
    "Match, market and model intelligence for the FIFA World Cup — REST + MCP, by Machina Sports.",
  lang: "en-US",
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ["link", { rel: "icon", href: "/favicon.ico" }],
    ...(POSTHOG_TOKEN
      ? [[
          "script",
          {},
          `!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSurveysLoaded onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey canRenderSurveyAsync identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug getPageViewId captureTraceFeedback captureTraceMetric".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);posthog.init('${POSTHOG_TOKEN}',{api_host:'https://us.i.posthog.com',defaults:'2025-05-24'})`,
        ] as [string, Record<string, string>, string]]
      : []),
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
      copyright: "© 2026 Machina Sports · machina.gg",
    },
    search: { provider: "local" },
    outline: { level: [2, 3] },
  },
})
