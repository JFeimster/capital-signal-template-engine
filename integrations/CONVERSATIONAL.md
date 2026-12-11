# Legacy conversational integration

**Superseded for new ChatGPT integrations:** see [the private plugin guide](PLUGIN.md). Action and local stdio remain available.

## Choose the transport

- **ChatGPT Custom GPT Action:** import [gpt-actions.json](../api-contract/gpt-actions.json). Configure API key authentication, Bearer, with the existing CAPITAL_SIGNAL_API_KEY. Do not paste the secret into instructions or the schema. Test plan first, then explicitly authorize a small JPEG campaign. The action returns an inline ZIP using openaiFileResponse, not a direct image or fake public URL. A single channel is also delivered as a one-image ZIP. The original /api/render and /api/batch remain unchanged. ZIP payload cap is 2.8 MB before base64 to remain below the existing serverless response budget; use JPEG or single output for larger packs. Actual ChatGPT file acceptance is subject to the client and must be verified in the GPT editor.
- **Local MCP (Codex or compatible stdio client):** use the existing Node 22.x installation and npm ci --ignore-scripts. Start node integrations/mcp-stdio.mjs. Configure the client to pass CAPITAL_SIGNAL_API_KEY from a secure environment. Optional CAPITAL_SIGNAL_OUTPUT_DIR controls the local artifact directory; default is capital-signal-exports relative to the server process working directory. The server creates unique files without overwriting existing files. Only approved content goes to the existing production API. It returns the actual local file path, not a hosted URL. The lightweight server implements the legacy MCP stdio handshake and tool calls, not a hosted ChatGPT OAuth plugin. No remote MCP endpoint or plugin is installed. Use an absolute script path in the client configuration.

Example Codex config.toml entry (adjust the path, set the secret in the launching environment):

```toml
[mcp_servers.capital_signal]
command = "node"
args = ["C:/Users/jason/OneDrive/Desktop/Sites/capital-signal-template-engine/integrations/mcp-stdio.mjs"]
env_vars = ["CAPITAL_SIGNAL_API_KEY", "CAPITAL_SIGNAL_OUTPUT_DIR"]
```

## Tools

- compile_campaign: plan only, no network call.
- render_campaign_image: requires channel and confirmed=true, returns a real local PNG/JPEG.
- render_campaign_pack: requires confirmed=true, returns a real local ZIP.

Input content: type (article/newsletter/video/offer/community), title, url, optional description, category, cta, campaignName, campaignId, format. Destination URLs are metadata, not fetched. No external publication, borrower data, or invented claims.

## Suggested GPT instructions

Use the approved title, description, CTA and destination URL supplied by the user. Compile a plan first. Show the planned output channels and request explicit approval before rendering. Do not guess financing claims, invent URLs, or publish anything. After approval call single or batch with confirmed=true. Return the actual attached ZIP. If the client cannot deliver the file, say so and use the existing Node CLI as a fallback. Do not expose credentials or retry failed renders automatically.

## Verification

npm test exercises auth, validation, confirmation, limits, real ZIP packaging, actual local MCP files, and stdio initialization/discovery/planning. The existing CI workflow runs this suite in both Chromium modes. These tests do not create a GPT or install a plugin. To verify the new live Action without creating a GPT, run node integrations/verify-action.mjs with the existing key in the process environment. The script checks the live plan, rejects missing confirmation, downloads and validates a real ZIP, and writes a uniquely named local artifact. This is not a test of the GPT UI itself.
