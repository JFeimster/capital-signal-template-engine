# Capital Signal Studio — Development Tasks

> **Canonical machine-readable backlog:** [tasks/capital-signal-tasks.json](tasks/capital-signal-tasks.json). Keep IDs and status synchronized. This is a production roadmap, not a request for recurring audits.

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
