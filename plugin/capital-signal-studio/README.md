# Capital Signal Studio — private plugin package

Portable Agent Plugins 1.0 package. Eight skills and the existing production /api/mcp endpoint. No account changes, installation, or publishing.

Version 0.2.0 uses standard MCP OAuth discovery. The shared provider activation and registered ChatGPT connection mapping are pending; see integrations/OAUTH.md in the repository. Existing API key integrations remain unchanged. No credentials are included.

MCP image content and embedded ZIP binary resources contain the actual bytes and SHA-256. The URN is not a public URL. ChatGPT native attachment/download behavior remains to be tested after private registration. Use the existing browser studio, local MCP or Node verifier when the client cannot extract the binary.

Full setup: https://github.com/JFeimster/capital-signal-template-engine/blob/main/integrations/PLUGIN.md

## Current connection status

This is the portable v0.2.0 source package, not the account-specific tunnel binding. The verified ChatGPT connection uses the existing Secure MCP Tunnel. Direct hosted OAuth remains deferred. Local Codex and API-key integrations remain supported. Do not install this package as a duplicate of the existing account plugin.
