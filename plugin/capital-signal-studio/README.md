# Capital Signal Studio — private plugin package

Portable Agent Plugins 1.0 package. Eight skills and the existing production /api/mcp endpoint. No account changes, installation, or publishing.

Private fixed bearer authentication is declared in mcp.json. Supply the credential through the supported connection UI. The remote endpoint uses CAPITAL_SIGNAL_MCP_API_KEY if configured, otherwise CAPITAL_SIGNAL_API_KEY. No OAuth setup or public submission is included. Verify private connection support in the actual host.

MCP image content and embedded ZIP binary resources contain the actual bytes and SHA-256. The URN is not a public URL. ChatGPT native attachment/download behavior remains to be tested after private registration. Use the existing browser studio, local MCP or Node verifier when the client cannot extract the binary.

Full setup: https://github.com/JFeimster/capital-signal-template-engine/blob/main/integrations/PLUGIN.md
