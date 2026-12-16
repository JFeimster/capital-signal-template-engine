<img width="1774" height="887" alt="social-preview-2x1" src="https://github.com/user-attachments/assets/a86cf401-f1f2-4e6d-a501-302c9712aa0f" />

# Capital Signal Studio

**Create. Customize. Dominate.**

A reusable branded graphics and campaign production engine for [Moonshine Capital](https://www.distilledfunding.com/). Turn reviewed articles, newsletters, videos, funding offers and community content into consistent marketing assets using one Canvas renderer, a browser-based creative studio and an authenticated rendering API.

[**Launch the studio**](https://capital-signal-template-engine.vercel.app/) · [API health](https://capital-signal-template-engine.vercel.app/api/health) · [Integration guide](integrations/README.md) · [Development backlog](https://github.com/JFeimster/capital-signal-template-engine/issues)

![Browser studio preview](https://github.com/user-attachments/assets/fd4d367b-9cda-46bb-bc1b-7054e154a203)

## What you can do today

- Create marketing graphics in a local-first, dependency-free browser editor with live Canvas previews.
- Choose from **11 template families** and **11 registered platform presets**, plus custom browser dimensions (200–4096 px).
- Customize brand assets, logo placement, typography, composition, color, image crop and supporting copy.
- Browse visual templates, manage independent brand asset collections and save reusable brand profiles on your device.
- Create campaign workspaces, save and restore revisions, and export reusable format packs.
- Export PNG, JPEG, carousel ZIPs, campaign ZIPs, configuration JSON and structured rendering requests.
- Compile five content types into reusable distribution packs and render them programmatically through an authenticated API.

## Content-to-Campaign

```mermaid
flowchart TD
    A[Approved article, newsletter, video, offer or community content] --> B[Shared content-to-campaign adapter]
    B --> C[Browser studio: review and customize]
    B --> D[Authenticated rendering API]
    C --> E[Shared Canvas rendering engine]
    D --> E
    E --> F[PNG / JPEG / ZIP / JSON manifest]
    F --> G[Human review and distribution]
```

| Content profile | Default outputs | Count |
| --- | --- | ---: |
| Article | OG, newsletter promotion, community, portrait feed, story | 5 |
| Newsletter | Edition cover, portrait feed, community, story | 4 |
| Video | YouTube thumbnail, square promotion | 2 |
| Funding offer | Landscape offer, portrait feed, story | 3 |
| Community | Square group post, portrait feed, landscape share | 3 |

The five profiles are implemented and regression-tested. Native Codex MCP and the private ChatGPT Secure MCP Tunnel have passed planning and real rendering tests. Remaining Wix, newsletter, video, PCC and Universal Offer Registry integrations are tracked separately. See [tunnel setup](integrations/TUNNEL.md).

## Quick start

### Browser studio — no API key required

1. Open the [live studio](https://capital-signal-template-engine.vercel.app/).
2. Choose a template or paste an individual structured payload into **Campaign workspace → Structured content JSON**.
3. Click **Build content campaign**, review the selected format pack and adjust creative controls.
4. Save a revision or export an image, ZIP or rendering request.

For example:

```json
{
  "type": "article",
  "title": "AI Tools for Business Funding",
  "description": "A practical guide for independent funding professionals.",
  "url": "https://www.distilledfunding.com/",
  "campaignName": "AI funding tools campaign"
}
```

Replace the example homepage URL with the actual approved content destination. See [all five example payloads](examples/content-campaigns.json).

### Local development

```bash
git clone https://github.com/JFeimster/capital-signal-template-engine.git
cd capital-signal-template-engine
python -m http.server 8080
```

Open http://localhost:8080. For an offline standalone distribution, run `python build.py` to regenerate the embedded asset registry and `standalone.html`. Run `python build.py --check` to verify exact registry/source consistency; CI enforces this check. Commit the regenerated `registry.js` with its source assets and `registry.json`. Browser editing does not require Node or API credentials.

## Rendering API

Base URL: `https://capital-signal-template-engine.vercel.app`

| Method | Endpoint | Output |
| --- | --- | --- |
| GET | `/api/health` | Configuration health |
| POST | `/api/render` | Single PNG or JPEG |
| POST | `/api/batch` | Campaign ZIP with manifest and rendering request |

Rendering endpoints require `Authorization: Bearer <CAPITAL_SIGNAL_API_KEY>` and JSON input. Set the key as a sensitive server-side Vercel environment variable and redeploy when configuring a new deployment. Do not commit or expose the key in browser code. Health confirms configuration, not a successful rendering request.

The API reuses the browser's rendering engine through headless Chromium. It blocks remote image retrieval and enforces a 2 MB request limit, five outputs per batch, 10 million total output pixels and a 4 MB response budget. Concurrency is limited per warm function instance, not globally.

See the [request schema](schemas/render-request.schema.json), [OpenAPI contract](api-contract/openapi.json) and [example rendering request](examples/render-request.json).

### Programmatic campaigns

Use Node.js 22.x and locked dependencies:

```bash
npm ci --ignore-scripts
node integrations/campaign.mjs --request content.json request.json
node integrations/campaign.mjs --render content.json campaign.zip
node integrations/campaign.mjs --verify
```

Request-only mode needs no credential. Rendering and verification require the API key in the caller's secure environment. The CLI writes a new ZIP without overwriting existing files. The verification command checks authenticated production PNG and JPEG ZIP responses, image signatures, PNG dimensions, manifest identity, byte counts and CRC integrity.

For complete usage, see [integrations/README.md](integrations/README.md).

## Template families and formats

| Creative families | Platform presets |
| --- | --- |
| Editorial, brand cover, product showcase | Social landscape, square, portrait feed |
| Funding offer, partner recruitment, founder insights | YouTube thumbnail, vertical story, Open Graph |
| Video thumbnail, educational carousel, case study | Facebook cover, LinkedIn company cover |
| Event promotion, publication header | LinkedIn personal cover, YouTube channel cover, X header |

Presets are working design dimensions; verify platform-specific cropping before distribution.

## Repository layout

```text
capital-signal-template-engine/
├── index.html                  # Creative studio
├── style.css                   # Studio design system
├── app.js                      # Shared Canvas renderer and editor
├── campaign.js                 # Campaign workspaces and exports
├── content-campaign.js         # Shared content profiles and adapter
├── registry.json               # Asset and template registry
├── registry.js                 # Embedded browser registry
├── assets/                     # Approved source artwork and references
├── api/                        # Health, single and batch endpoints
├── server/render.mjs           # Headless rendering and validation
├── api-contract/openapi.json   # Rendering API contract
├── schemas/                    # Rendering request schema
├── integrations/               # Node client, CLI and documentation
├── examples/                   # Reusable JSON payloads
├── tests/                      # Browser and API regression tests
├── build.py                    # Standalone HTML generation
└── package-lock.json           # Reproducible dependencies
```

## Validation

```bash
npm ci --ignore-scripts
npm audit --omit=dev --audit-level=moderate
npm test
```

The API test suite requires a compatible Linux Chromium environment; use the bundled Chromium on Linux or set `CHROME_PATH` to a compatible installed browser. The browser regression suite requires Python, Playwright, Pillow and a local HTTP server.

**Verified milestones:** Phase 5A [CI passed](https://github.com/JFeimster/capital-signal-template-engine/actions/runs/48699320466), including browser regressions, five content profiles, real image/ZIP exports and production API health. The authenticated production smoke test also passed on the owner's local machine, returning a 830,132-byte PNG and a 450,078-byte three-image JPEG ZIP. Dependency audit reported zero vulnerabilities at validation time.

## Development roadmap

| Phase | Status |
| --- | --- |
| 1 / 1A — MVP and production foundation | Complete |
| 2 / 2B — Creative expansion and advanced studio | Complete |
| 3 — Campaign intelligence | Complete |
| 4 / 4A — Rendering API and remediation | Complete |
| 5A — Content-to-Campaign adapter | Deployed and tested |
| 5B — Blog integration | [Issue #1](https://github.com/JFeimster/capital-signal-template-engine/issues/1) |
| 5C — Funding Agency Blueprint | [Issue #2](https://github.com/JFeimster/capital-signal-template-engine/issues/2) |
| 5D — ChatGPT / MCP | [Issue #3](https://github.com/JFeimster/capital-signal-template-engine/issues/3) |
| 5E — Moonshine Capital TV | [Issue #4](https://github.com/JFeimster/capital-signal-template-engine/issues/4) |
| 5F — Wix Groups | [Issue #5](https://github.com/JFeimster/capital-signal-template-engine/issues/5) |
| 5G — PCC and Universal Offer Registry | [Issue #6](https://github.com/JFeimster/capital-signal-template-engine/issues/6) |

GitHub Issues is the canonical development tracker. Each remaining integration has its own checklist and execution prompt.

## Scope and limitations

Capital Signal Studio is a deterministic creative production tool, not an AI image generator or a freeform design editor. Browser campaign history and custom assets are device-local; there is no shared account database. Server-side fonts may differ from desktop fonts. Binary rendering responses are not hosted asset URLs. Review graphics, destination links, financing claims and platform crops before publication. No automatic publishing is implemented.

Built for the Moonshine Capital ecosystem.

## Conversational creative automation (Phase 5D)
Plugin-first: see [private plugin setup](integrations/PLUGIN.md), [portable package source](plugin/capital-signal-studio/), and [Issue #3](https://github.com/JFeimster/capital-signal-template-engine/issues/3). Existing API, Action and local MCP remain unchanged. The hosted plugin source is synchronized to v0.3.6: nine skills, existing Tunnel binding, no direct MCP declarations. Browser activation and Site Brand Assets planning were demonstrated. Direct client configuration remains separate in [integrations/codex/mcp.json](integrations/codex/mcp.json). Build the hosted ZIP with `python scripts/package-plugin.py`; repository CI does not update the private ChatGPT release.

## Brand source and generated files

The runtime uses approved transparent logo derivatives and the reviewed local artwork snapshot. See `assets/brand-tokens.json` and `assets/brand-runtime-manifest.json` for source provenance, hashes and file sizes. Original brand masters remain in the independent brand library. Keep archives, local credentials, the tunnel launcher, generated standalone HTML, `dist/` and campaign exports out of Git and Vercel.
