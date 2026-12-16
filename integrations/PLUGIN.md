# Phase 5D — Private Capital Signal Studio plugin

Plugin-first supersedes Custom GPT-first; existing Action, REST API, browser and local MCP remain compatible.

## Package and endpoint
Run `python scripts/package-plugin.py` to generate dist/capital-signal-studio-plugin.zip. CI also validates and uploads the ZIP as a workflow artifact. The default ZIP is the browser-compatible hosted v0.3.6 package, with all nine skills and the existing Tunnel app binding. No direct MCP manifest is permitted in this package; CI checks both manifests, the binding, and the complete file inventory. The separate direct configuration is [codex/mcp.json](codex/mcp.json). Local checks are not host approval.

Remote endpoint: https://capital-signal-template-engine.vercel.app/api/mcp. Stateless Streamable HTTP JSON responses; MCP 2025-11-25, 2025-06-18 and 2025-03-26. No sessions or GET/SSE streams. All requests require bearer authentication, restricted Origin when present, 16 KB request cap and 2.8 MB raw binary cap. Optional CAPITAL_SIGNAL_MCP_API_KEY takes precedence over existing CAPITAL_SIGNAL_API_KEY. Never include either in package, URLs or logs. Phase 5D.1 adds fail-closed OAuth resource validation and discovery. Direct hosted OAuth activation remains deferred; the existing Tunnel app is the accepted ChatGPT binding. See [OAuth activation](OAUTH.md). Existing API-key clients remain supported; no shared Auth changes made.

Tools: compile_campaign, render_campaign_image, render_campaign_pack. Rendering requires confirmed=true. Existing content adapter and renderer are reused. Images are native MCP image content; ZIPs are embedded binary resources with SHA-256 and bytes. URNs are identifiers, not HTTP download links. Hosted ZIP delivery was verified on December 11, 2026 via the Tunnel; standalone image delivery returned metadata in that test. The Node verifier saves real bytes; local stdio/CLI is a fallback. If host delivery is unsupported, evaluate a supported file delivery extension or existing authorized storage.

## Acceptance
1. CI passes and production /api/mcp rejects missing credentials.
2. Use Node 22, npm ci --ignore-scripts, then node integrations/verify-mcp.mjs with a credential supplied securely in the process environment. Verifier checks initialization, discovery, confirmation, live PNG and ZIP, integrity, and saves actual files in capital-signal-exports (or CAPITAL_SIGNAL_OUTPUT_DIR).
3. The existing private ChatGPT release v0.3.6 was updated in place and browser activation plus Site Brand Assets planning were demonstrated on December 16, 2026. Repository builds do not change that release. Do not create duplicate apps or upload new versions without authorization. Rendering was not retested in the v0.3.6 skill test.

Direct Codex remote connection (use the MCP-specific env var if configured):
```toml
[mcp_servers.capital_signal_remote]
url = "https://capital-signal-template-engine.vercel.app/api/mcp"
bearer_token_env_var = "CAPITAL_SIGNAL_API_KEY"
```

References: https://developers.openai.com/plugins/build/plugins ; https://developers.openai.com/plugins/build/auth ; https://modelcontextprotocol.io/specification/2025-11-25/basic/transports ; https://modelcontextprotocol.io/specification/2025-11-25/server/tools

## v0.3.7 — Visual Asset Production (repository candidate)

Site Brand Assets now supports exact-source visual inventories, authorized native image generation and transformations, placement briefs, portable brand and asset JSON contracts, and Codex handoffs. The contracts live alongside the skill and are included in the hosted ZIP. They are planning/interchange formats, not native Studio imports or remote brand storage. Run `python tests/site_brand_assets.py` after installing jsonschema for offline validation. No production render is required by these tests. The live private ChatGPT release stays at v0.3.6 until separately updated and tested.
