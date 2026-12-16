# Capital Signal Studio — private plugin

Version 0.3.6 is a browser-compatibility candidate. It binds the existing Capital Signal Studio — Tunnel app to the nine-skill private plugin. No direct MCP declarations are included. Keep the authorized Windows tunnel client running to use hosted ChatGPT tools. The tunnel supplies upstream authentication; no credentials are packaged. Do not enable shared OAuth or create duplicate connections.

Use compile_campaign to plan reviewed content. Obtain explicit authorization before calling render_campaign_image or render_campaign_pack with confirmed=true. Never publish or retry failed renders without authorization.

Hosted planning and rendering passed on December 11, 2026. The ZIP binary was delivered and independently verified. A standalone image call returned metadata in the tested host; the identical image was available from the verified ZIP. Never invent a download URL from an artifact URN.

Existing local Codex stdio configuration and API-key rendering workflows remain separate and unchanged. See the repository for setup and fallback instructions:
- https://github.com/JFeimster/capital-signal-template-engine/blob/main/integrations/TUNNEL.md
- https://github.com/JFeimster/capital-signal-template-engine/blob/main/integrations/CODEX-WORKFLOW.md

Browser availability must be verified after upload. No rendering or publication is authorized by installation.

## Hosted v0.3.6 baseline

This package is the browser-compatible hosted source: nine skills, existing Tunnel app binding, no direct MCP declaration. Keep direct client configuration in `integrations/codex/mcp.json` outside this package. Browser access and Site Brand Assets planning were demonstrated on December 16, 2026; rendering was not retested during that skill test. Build with `python scripts/package-plugin.py` from the repository root. Repository packaging does not automatically update the private ChatGPT release.

## v0.3.7 — Visual Asset Production

Adds placement briefs, visual inventories, authorized native image generation/editing, portable JSON contracts and Codex handoffs. Native image tools depend on the host; the Tunnel still renders only the default brand. No persistent vault or native Studio import is introduced. This is repository source, not an automatic hosted release update.
