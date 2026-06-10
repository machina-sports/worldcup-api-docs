# World Cup Intelligence API — Docs

Developer documentation for the World Cup Intelligence API, served at
https://worldcup-docs.machina.gg (VitePress static site, nginx).

- `npm run dev` — local dev server
- `npm run build` — static build to `.vitepress/dist`
- Deploy: push a `v*` tag → GitHub Actions builds/pushes
  `machinasports/worldcup-docs:<tag>` → bump the image in
  `kubernetes/docs-deployment.yaml` and `kubectl apply` (cluster
  `mks-community-cluster`, ns `tenant-machina-drops`).

Content source of truth: `machina-client-api/core/worldcup/allowlist.py`
(REST) and `server/mcp/mcp_tools/worldcup_tools.py` (MCP).
