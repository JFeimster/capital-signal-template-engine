# Phase 5D — Private Capital Signal Studio plugin

Plugin-first supersedes Custom GPT-first; existing Action, REST API, browser and local MCP remain compatible.

## Package and endpoint
Run `python scripts/package-plugin.py` to generate dist/capital-signal-studio-plugin.zip. CI also validates and uploads the ZIP as a workflow artifact. Format follows Agent Plugins 1.0 and OpenAI portable plugin requirements; local checks are not host approval.

Remote endpoint: https://capital-signal-template-engine.vercel.app/api/mcp. Stateless Streamable HTTP JSON responses; MCP 2025-11-25, 2025-06-18 and 2025-03-26. No sessions or GET/SSE streams. All requests require bearer authentication, restricted Origin when present, 16 KB request cap and 2.8 MB raw binary cap. Optional CAPITAL_SIGNAL_MCP_API_KEY takes precedence over existing CAPITAL_SIGNAL_API_KEY. Never include either in package, URLs or logs. No OAuth provider configured. OpenAI private package docs permit a fixed bearer declaration; actual host connection acceptance still needs verification. Public remote submissions need OAuth. BrokerFlow's shared Auth configuration and audience/client allowlist must not be reused blindly; no changes made there.

Tools: compile_campaign, render_campaign_image, render_campaign_pack. Rendering requires confirmed=true. Existing content adapter and renderer are reused. Images are native MCP image content; ZIPs are embedded binary resources with SHA-256 and bytes. URNs are identifiers, not HTTP download links. Actual ChatGPT download behavior remains unverified. The Node verifier saves real bytes; local stdio/CLI is a fallback. If host delivery is unsupported, evaluate a supported file delivery extension or existing authorized storage.

## Acceptance
1. CI passes and production /api/mcp rejects missing credentials.
2. Use Node 22, npm ci --ignore-scripts, then node integrations/verify-mcp.mjs with a credential supplied securely in the process environment. Verifier checks initialization, discovery, confirmation, live PNG and ZIP, integrity, and saves actual files in capital-signal-exports (or CAPITAL_SIGNAL_OUTPUT_DIR).
3. After separate authorization register private ZIP and connect through the supported credential flow. Verify discovery, plan, approval, single image and pack in both ChatGPT and Codex. Do not mark host acceptance complete until demonstrated.

Direct Codex remote connection (use the MCP-specific env var if configured):
```toml
[mcp_servers.capital_signal_remote]
url = "https://capital-signal-template-engine.vercel.app/api/mcp"
bearer_token_env_var = "CAPITAL_SIGNAL_API_KEY"
```

References: https://developers.openai.com/plugins/build/plugins ; https://developers.openai.com/plugins/build/auth ; https://modelcontextprotocol.io/specification/2025-11-25/basic/transports ; https://modelcontextprotocol.io/specification/2025-11-25/server/tools
