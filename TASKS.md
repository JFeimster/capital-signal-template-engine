# Capital Signal Studio — Development Tasks

> **Canonical machine-readable backlog:** [tasks/capital-signal-tasks.json](tasks/capital-signal-tasks.json). Keep IDs and status synchronized. This is a production roadmap, not a request for recurring audits.

## Product expansion specification

- [Complete nine-section product specification](docs/CAPITAL_SIGNAL_EXPANSION_SPEC.md)
- [Structured expansion specification](docs/campaigns/expansion-spec.json)
- [Selective archive import plan](docs/campaigns/ARCHIVE_IMPORT_PLAN.md)

## Operating rules

- Reuse the working browser studio, Canvas renderer, authenticated API, MCP tunnel and **27 campaign presets**.
- Do not add a dashboard, database, plugin or service by default.
- Implement in **batches**; do not require one chat per task.
- Rendering/spending credits and publication require separate explicit authorization.
- Update the JSON registry after completing tasks. Add GitHub issue URLs only when issues are created; do not duplicate tasks in multiple trackers.

## Batch 01 — Integrated campaign production (P0)

**Outcome:** Select a preset → customize → review → compile → explicitly approve rendering → download a complete campaign package.

- [ ] **CS-001 — Campaign-to-assets production workflow.** Connect existing campaign briefs to existing compile/render tools, with explicit per-render authorization. Return downloadable asset pack and reusable request. **Done when:** A selected preset can generate an approved render request and, after authorization, a ZIP without manual re-entry.
- [ ] **CS-002 — Native campaign preset library in Studio.** Add browse/search/filter and select for 27 canonical presets inside existing Studio, with editable fields and no parallel registry. **Done when:** Studio can select any of 27 canonical IDs and populate a campaign workspace.
- [ ] **CS-003 — Campaign ZIP packaging contract.** Standardize export names and include images, source brief, manifest, approved copy, alt text, channel notes and provenance; reuse existing ZIP functionality. **Done when:** Single ZIP contains manifest with campaign ID, assets and filenames and no secrets.
- [ ] **CS-004 — Creative review and approval workspace.** Reuse existing browser preview and revisions to compare crops and copy; separate draft/approved/render-authorized/publish-authorized states. **Done when:** User can review variants and approve exact copy/outputs before rendering.

## Batch 02 — Scale production and reuse (P1)

- [ ] **CS-005 — Batch campaign preparation.** Prepare multiple registry campaigns in one run, preserve per-campaign IDs and render authorization; enforce existing API limits. **Done when:** A batch of selected presets yields separate organized requests/packs, with safe partial-failure handling.
- [ ] **CS-006 — Reusable brand and design variations.** Expose existing approved Moonshine Capital brand profiles and template families as selectable campaign variants, without regenerating brand assets. **Done when:** Campaign can choose a named visual direction and output previews across supported dimensions.
- [ ] **CS-007 — Article, newsletter and video repurposing.** Map existing five content profiles to registry campaign inputs; allow URL/text/structured payload and generate channel copy. **Done when:** One source article/newsletter/video can produce an editable campaign brief and compatible outputs.
- [ ] **CS-008 — Campaign asset archive and index.** Define searchable campaign manifest and file layout using existing repositories/storage; avoid introducing a database unless required. **Done when:** Campaign outputs are traceable by ID, source, category, version and approved destination.
- [ ] **CS-009 — Affiliate recruitment campaign sequences.** Turn existing affiliate presets into reusable multi-post sequences with channel copy, CTA and rotation schedule. **Done when:** At least three recruitment sequences have structured briefs and reusable copy, without publishing.

## Batch 03 — Connected distribution and attribution (P2)

- [ ] **CS-010 — Wix content and offer intake.** Use existing Wix content and approved offers as campaign sources via established integrations; preserve applicant/partner routing. **Done when:** A selected published Wix item can populate a campaign brief without duplicate manual entry.
- [ ] **CS-011 — Partner Command Center marketing resource handoff.** Provide approved campaign packages and metadata to existing PCC partner resource workflows, using existing auth and storage. **Done when:** An approved asset pack can be referenced by PCC without duplicating the campaign system.
- [ ] **CS-012 — Distribution-ready content packs.** Produce captions, hashtags, alt text, crop guidance and scheduling metadata for requested platforms; no automatic posting. **Done when:** ZIP contains platform-specific draft copy and assets; distribution remains separately authorized.
- [ ] **CS-013 — Campaign performance feedback loop.** Map approved campaign IDs/UTMs to existing analytics and conversion signals without a new dashboard. **Done when:** Reports can attribute tracked visits and conversions to campaign IDs when source data is available.

## Batch 04 — Workstation and adaptive rendering

- [ ] **CS-014 — Studio workstation redesign (P0).** Replace long stacked workspace with persistent canvas, compact navigation, collapsible/resizable library and tabbed inspector; preserve all existing controls and IDs or provide compatibility adapters. **Done when:** Canvas visible on initial desktop view; all existing controls reachable; mobile layout usable; existing export and workspace functions preserved.
- [ ] **CS-015 — Responsive layout and typography engine (P0).** Define aspect-ratio-aware layout regions, whole-word wrapping, measured font fitting, min/max size, element bounds and overlap diagnostics in shared renderer. **Done when:** ACTUALLY remains a whole word; no text clipping or overlap in representative landscape, square, portrait and story outputs.
- [ ] **CS-016 — Subject-safe crop and focal point controls (P0).** Add normalized focal points and protected subject regions, contain/cover modes, per-format crop overrides and optional detection adapter; preserve manual adjustments. **Done when:** Founder portrait head remains inside protected region in sample outputs; user can override and lock crop.
- [ ] **CS-017 — Format filmstrip and batch auto-fit (P0).** Provide output cards with live previews, fit diagnostics, per-format overrides, batch autofit and export preflight. **Done when:** Every selected output has a preview and actionable fit status; batch applies layout without destroying locked overrides. *Coordination:* Coordinate with CS-004; CS-017 owns fit diagnostics and format previews.
- [ ] **CS-018 — Integrated prompt assistant and structured creative patches (P0).** Move existing prompt builder into Studio; normalize campaign brief to shared adapter; build field-specific prompts and validate proposed JSON changes with diff, apply and undo; use existing MCP workflow without browser secrets. **Done when:** All 27 presets accessible; user can request copy/style/layout revisions and apply validated patches without overwriting locked fields. *Coordination:* Share preset integration with CS-002; CS-018 owns prompt/patch workflow.

## Batch 05 — Archive and new production families

- [ ] **CS-019 — Archive asset classification and import (P1).** Import selected references, reusable art and editable sources from supplied archive using hashes, stable IDs, source manifests and WebP previews; preserve source assets separately. **Done when:** Import manifest distinguishes reference, artwork, editable template, draft proof and production eligibility; no duplicates or private evidence exposed.
- [ ] **CS-020 — Expanded family and format registry (P1).** Add conversion, web/app, partner, product, sales and proof families, with supported format compatibility and responsive variants; retain 11 existing families. **Done when:** New families selectable with usable layouts; incompatible format combinations disabled or clearly labeled. *Coordination:* Coordinate with CS-006; CS-020 owns family/format registry, CS-006 owns creative directions.
- [ ] **CS-021 — Partner and affiliate campaign personalization (P1).** Support partner identity, optional approved co-branding, referral URL, QR code and CSV/JSON batch inputs; isolate partner data. **Done when:** Pack generated for approved partner identity and referral destination with distinct manifest and no cross-partner leakage. *Coordination:* Extend CS-009 recruitment sequences with personalization, not a duplicate sequence library.
- [ ] **CS-022 — Landing page and funnel production kit (P1).** Generate responsive hero assets, sections, CTA copy and optional static HTML/CSS components; integrate existing Tally/Wix/Vercel destinations without deploying. **Done when:** Package contains responsive web assets and semantic HTML with actual approved links; no simulated working form.
- [ ] **CS-023 — Product and integration campaign kits (P1).** Add source adapters for product/tool metadata and screenshots, using existing resource and offer registries; create launch and feature packs. **Done when:** Real approved product metadata yields a coordinated kit with accurate source and destination; illustrative screenshots labeled.
- [ ] **CS-024 — Multi-format export adapters (P1).** Extend supported exports with WebP and transparent PNG where appropriate, and separate editable DOCX/PPTX/PDF/HTML generators based on supplied source templates; do not pretend raster files are editable vectors. **Done when:** Exports identify actual file type and editability; document output retains editable fields; existing PNG/JPEG/ZIP unaffected.
- [ ] **CS-025 — Campaign export pack expansion (P1).** Add partner, funnel, product, onboarding, sales, newsletter, video and proof packs; include channel-specific copy, manifest and naming; respect existing render limits. **Done when:** Pack selection produces coherent output definitions; large packs chunk safely and require render authorization where applicable. *Coordination:* Extend CS-003 packaging contract and CS-012 channel copy; reuse both.
- [ ] **CS-026 — Proof-ready publication gates (P1).** Reuse evidence schema and publication gates from archive; allow draft examples but block public proof packs until evidence and permissions approved. **Done when:** Draft proof templates visibly marked; approved-public state and valid permission required for release; evidence remains private.

## Batch 06 — Connected asset distribution

- [ ] **CS-027 — Resource handoff and integration adapters (P2).** Extend existing PCC, Wix, Tally and Vercel workflows with portable manifest links and asset references; preserve existing auth and routing. **Done when:** Approved packs can be referenced by existing consumers without duplicating storage or introducing credentials into browser code. *Coordination:* Extend CS-010 and CS-011 adapters rather than creating competing integrations.

## Recommended execution order

Coordinate **Batch 04 + Batch 01** first, respecting dependencies (CS-002 before CS-018). Then coordinate Batch 05 + Batch 02 and Batch 06 + Batch 03. Preserve the existing 11 template families and 27 campaign presets; fix shared renderer and workspace limitations before expanding the library. Archive import is a distinct development task, not an instruction to upload every source asset.

## Add a task

Append an object using `task_template` in the JSON file. Assign the next unique `CS-###` ID, set priority/status/dependencies and a measurable acceptance criterion. This file is the readable overview; the JSON registry is the master record.

## Reusable batch execution prompt

```text
PROCEED — Capital Signal Studio [BATCH-ID] from tasks/capital-signal-tasks.json.
Read TASKS.md, the selected task IDs, and relevant existing code.
Implement the batch in the existing JFeimster/capital-signal-template-engine repo.
Preserve working systems; do not run broad infrastructure audits or create parallel tools.
Run only targeted tests necessary for the changed behavior.
Commit authorized code changes to main and update task statuses in the canonical JSON registry.
Do not render paid assets, publish, distribute or change unrelated external systems without explicit authorization.
Return changed files, commit, delivered functionality and any genuine blockers.
```
