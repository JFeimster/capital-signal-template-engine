# Secure MCP Tunnel compatibility

The existing Windows tunnel forwards an owner-supplied Capital Signal API key to the production MCP endpoint. Do not enable Supabase OAuth or expose anonymous rendering. The host-facing catalog advertises no additional user OAuth only after API-key authentication; OAuth-authenticated callers still receive OAuth metadata and local grants are enforced.

## Protocol
HTTP supports modern MCP 2026-07-28 and the three existing legacy revisions. Modern discovery returns supportedVersions, capabilities, resultType and server identity metadata. Modern calls validate the required per-request metadata and mirrored headers. Legacy initialize, stdio Codex, API-key authentication and render approval requirements remain unchanged.

References: https://modelcontextprotocol.io/specification/2026-07-28/server/discover and https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http .

## Verification
Run `node integrations/verify-mcp-modern.mjs` with the existing key in the process environment. It checks unauthenticated denial, modern discovery, tools/list and compilation without rendering. Then test the existing tunnel registration in ChatGPT. Host discovery and artifact delivery require actual host acceptance.

## Harpoon
The 2026-12-11 support archive showed four server/discover HTTP 400 failures and eight unsupported harpoon commands. Harpoon has zero configured targets. It is an optional HTTP callout channel, not the creative MCP server. Do not add arbitrary HTTP targets. The v0.0.22 configuration supports `control_plane.poll_channels: [main]` to restrict polling to the MCP channel; use only if needed in an explicitly authorized local launcher change. See https://github.com/openai/tunnel-client/blob/v0.0.22/docs/configuration.md . No local tunnel changes are part of this server patch.

## Accepted hosted workflow (2026-12-11)

The registered tunnel has passed native ChatGPT tool discovery, planning, one image render and one campaign-pack render. The delivered ZIP was decoded and checked; its group JPEG matched the standalone render SHA-256. The standalone tool returned metadata only in that session. Keep the Windows tunnel running while using ChatGPT. The local Codex stdio workflow remains independent. The private account plugin is now v0.3.6, with nine skills and the existing Tunnel binding. Browser activation and Site Brand Assets planning were verified on December 16, 2026. The hosted package intentionally omits direct MCP declarations; direct Codex configuration is separate at integrations/codex/mcp.json. Repository builds do not update the private release. Do not recreate or publish either plugin or alter shared Auth to solve account packaging.
