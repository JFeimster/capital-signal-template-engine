# Phase 5D.1 — OAuth activation (owner approval required)

The existing API key paths remain intact. Hosted ChatGPT requires a registered MCP connection with OAuth. The new resource-server code is deployed independently of shared Supabase configuration; OAuth tokens are rejected until explicit activation. No new OAuth server, database, credentials or shared settings are created by this change.

## Verified provider and boundaries

Existing platform-core Supabase project loaowmappekunngjknnx is active. BrokerFlow has an existing ChatGPT registration and resource-specific authorization history. Do not reuse its client, change Site URL, rotate signing keys, enable DCR, or overwrite a shared token hook. Current Supabase documentation describes customizing the audience via an access token hook; inspect live token behavior first. Require exact Capital Signal audience, never accept generic authenticated or BrokerFlow audiences.

Resource: https://capital-signal-template-engine.vercel.app/api/mcp
Protected resource metadata: https://capital-signal-template-engine.vercel.app/.well-known/oauth-protected-resource/api/mcp
Issuer: https://loaowmappekunngjknnx.supabase.co/auth/v1
Issuer discovery: https://loaowmappekunngjknnx.supabase.co/.well-known/oauth-authorization-server/auth/v1

## Activate only after separate authorization

1. Inspect existing OAuth consent UI, redirect allowlist, signing mode and active token hook. Verify issuer metadata and PKCE support. Keep existing BrokerFlow authorization working.
2. Register a distinct approved Capital Signal OAuth client using the exact ChatGPT callback and supported client authentication mode. Do not enable unrestricted dynamic registration as a shortcut.
3. Verify access token audience is exactly the Capital Signal resource. If provider does not issue resource-bound audiences natively, obtain approval for a client-specific token-hook branch preserving every other client's claims. Do not deploy a replacement global hook. Verify refresh also retains the audience.
4. In Capital Signal's Vercel project only, configure the following through the dashboard (no values in chat or Git):
   - CAPITAL_SIGNAL_SUPABASE_PUBLISHABLE_KEY: existing platform-core sb_publishable_ key, not service-role or secret key.
   - CAPITAL_SIGNAL_OAUTH_CLIENT_IDS: exact approved Capital Signal OAuth client IDs, comma separated.
   - CAPITAL_SIGNAL_OAUTH_PLAN_SUBJECTS: approved Supabase user UUIDs for planning only.
   - CAPITAL_SIGNAL_OAUTH_RENDER_SUBJECTS: approved Supabase user UUIDs for planning and rendering.
   - CAPITAL_SIGNAL_OAUTH_ENABLED=true: only after the preceding checks.
5. Redeploy and verify authenticated OAuth initialization, listing, planning, denial for a plan-only user, and one explicitly approved render. Verify existing API-key smoke test again. All OAuth tokens must be verified by Supabase Auth getUser endpoint before local grants are applied. Local grants are not user-editable JWT metadata; scopes advertised to the provider are standard openid identity scope, not invented provider scopes.
6. In ChatGPT Plugins, Add custom MCP server, use the resource URL and OAuth connection settings from the approved registration. Obtain the returned plugin_asdk_app technical connection ID. Link that verified ID to the EXISTING Capital Signal Studio plugin using .app.json and extensions.com.openai.apps. This is a connection registration, not a second creative plugin. Do not create another Capital Signal Studio package. The private v0.2.0 package uses portable MCP discovery rather than a fixed API-key declaration; it cannot complete host authentication until these steps are done.
7. Test in a fresh Work conversation and Codex: discovery, actual plan, then authorized PNG and ZIP. Keep Issue #3 open until passed. If provider cannot issue a resource-bound token, stop rather than relax audience validation.

Existing internal clients can continue using CAPITAL_SIGNAL_API_KEY (or CAPITAL_SIGNAL_MCP_API_KEY for MCP). No secret key is sent to the browser, no shared data is read by rendering tools. OAuth 401 challenges advertise resource metadata; permission denial blocks rendering before calling Chromium.

References: https://developers.openai.com/plugins/build/auth ; https://developers.openai.com/plugins/build/plugins ; https://supabase.com/docs/guides/auth/oauth-server/mcp-authentication ; https://supabase.com/docs/guides/auth/oauth-server/token-security
