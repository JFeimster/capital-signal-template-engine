<img width="1200" height="825" alt="site-preview" src="https://github.com/user-attachments/assets/fd4d367b-9cda-46bb-bc1b-7054e154a203" />

# Capital Signal Studio — Phase 1

A dependency-free, local-first marketing graphic generator for Moonshine Capital.

## Run
Open `index.html` in Chrome or Edge. Alternatively, from this directory run `python -m http.server 8080` and visit `http://localhost:8080`. The separate standalone HTML distribution embeds all assets and scripts. No API keys, installation, or network requests are needed.

## Workflow
1. Choose a template family and platform preset.
2. Edit headline, eyebrow, subtitle and CTA. Select an existing logo or portrait, or import a PNG/JPEG/WebP screenshot.
3. Adjust accent, headline scale, crop and horizontal focus. Toggle the safe-area guide if needed.
4. Export one PNG or select multiple output presets and export a ZIP containing images plus campaign JSON.
5. Save/import campaign JSON to resume editing later. Destination URL is metadata, not a clickable image link.

## Structure
- `index.html`, `style.css`: studio interface.
- `app.js`: deterministic Canvas renderer, editor, file imports, PNG and ZIP export.
- `registry.json`: brand tokens, template definitions, platform presets, asset manifest and provenance.
- `registry.js`: browser-ready embedded registry; regenerate with `python build.py` after changing registry or assets.
- `assets/`: optimized supplied logo and portrait assets, plus three static references for future design work.
- `examples/`: example campaign configuration.

## Scope and limitations
Five template families, eleven output presets, thirteen registered assets (three reference-only). Canvas text layout is adaptive; the templates share a rendering core and use family-specific layout logic. This is not a freeform drag-and-drop editor. There is no hosted service, database, account system, automatic publishing, AI API, or vector export. Platform presets are working dimensions, not newly verified requirements. Safe-area guides are approximate except for the specified YouTube central design area; confirm platform previews before publishing. Logo PNG/WebP source geometry is preserved, but raster logo assets may have opaque backgrounds. The default font is system Arial, not a proprietary brand typeface. No simulated financial dashboard or unverified customer results are included in the default rendering choices. Review promotional claims before distribution.

## Validation
Chromium automation loaded the standalone HTML using the browser's set-content method (the test environment blocked direct file URL navigation). Five families across five selected presets were exercised, PNG dimensions checked, ZIP CRC and entries checked, campaign JSON saved and restored, image upload checked, no uncaught browser errors. The remaining presets are registered and available; platform crop behavior is not externally verified.

To repeat the smoke test: `python build.py`, install Python packages `playwright` and `Pillow`, run `python -m playwright install chromium`, then `python tests/smoke.py`.

## Phase 4 — Rendering API
Set a strong random CAPITAL_SIGNAL_API_KEY in Vercel production environment variables and redeploy. Without it rendering fails closed (503). POST /api/render for one output or /api/batch for up to five. Use Authorization: Bearer <key> and Content-Type: application/json. See examples/render-request.json and api-contract/openapi.json. Example: curl -H "Authorization: Bearer $CAPITAL_SIGNAL_API_KEY" -H "Content-Type: application/json" --data @examples/render-request.json https://capital-signal-template-engine.vercel.app/api/render -o graphic.jpg. Limits: 2 MB request, 10 million total output pixels, 4 MB response, one active request per warm function instance (not a global rate limiter). No remote asset URLs are fetched. The browser UI remains local-first. Headless rendering uses the same Canvas code; system fonts can differ. npm install && npm test runs API rendering tests; CHROME_PATH optionally points to installed Chromium.

## Phase 5 — Content-to-Campaign
See [integration guide](integrations/README.md) for shared content profiles, browser campaign builder, Node adapter, request-only mode and authenticated production smoke test. Existing rendering endpoints remain unchanged.
