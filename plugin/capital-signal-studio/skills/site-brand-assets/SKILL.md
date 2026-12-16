---
name: site-brand-assets
description: Review website artwork, visually inventory assets, plan or create placement-specific branded graphics, transform source images, and export reusable brand profiles and implementation handoffs.
---

# Site brand assets

Use for a live site, preview, repository, screenshots or supplied artwork. Default creative direction is Capital Signal unless the user or existing brand specifies another. Do not assume a request to review or add a site authorizes generation, rendering, publishing, registration or repository edits.

## 1. Discover and inventory

Inspect accessible pages and, when available and relevant, source HTML/CSS, asset directories, existing registry and prior artwork. Distinguish live observation, source-only evidence, user-supplied material and inference. Record inaccessible pages and do not infer directory entries, dimensions or claims. Reconcile existing and proposed assets before recommending replacements. Prefer reuse over duplicates.

For each existing asset provide a stable ID, actual source URL or supplied file, page/placement, purpose, observed dimensions if known, and recommended keep/reuse/transform/replace action. Show the actual asset inline or as a thumbnail when the host supports that exact source; otherwise provide a labeled source link. Never substitute generic image-search results for existing artwork, or use unrelated reference images as decoration. Label any optional visual inspiration separately and only include it when requested or materially helpful. Distinguish actual artwork from conceptual layouts.

For Capital Signal creative direction, read [the design guide](references/capital-signal-design-guide.md). Adapt its visual treatment to the target brand; do not add Moonshine Capital marks to another brand without direction.

## 2. Briefs and production queue

Offer whole-site discovery or targeted placements (hero, cards, banners, process illustrations, social previews, directory graphics). For each requested concept include asset ID, page/component, purpose, target dimensions or aspect ratio (label estimates), subject, composition, crop/safe zone, palette, exact approved copy or no embedded text, accessibility alt text, source/reference, desired formats, and creative variation. Preserve existing visual identity and meaningful subjects. Diversify characters, environment, composition and poses where applicable. Keep text in HTML when suitable. Identify priority and reuse/transform/generate action. Do not automatically expand a small request into a full campaign.

## 3. Create or transform artwork

If user requests only review, return the inventory and concise prioritized briefs, not generated artwork. Offer the next production action. If explicitly authorized to create or edit images, use native ChatGPT image generation when available and suitable for original creative imagery or source-image transformations. Use the actual supplied/retrieved reference if available to the image tool; never claim to have used a reference that could not be passed to it. Preserve identity and significant details unless instructed otherwise; distinguish transformation from original photography, and check reuse rights when unclear. Do not silently substitute stock search for generation. Respect the requested number of outputs and variants; do not regenerate failed or paid assets without renewed authorization. If native generation is unavailable, return actionable generation briefs, not fictitious finished files.

For deterministic typography, layout, cropping and exports use the browser studio at https://capital-signal-template-engine.vercel.app/. Brand Vault accepts PNG, JPEG and WebP logos/supporting images. Choose a suitable template and dimensions (200–4096 px in browser), adjust brand text, crop, zoom, focus, layout and colors, inspect preview, then export requested files. Saved profiles and assets are device-local. Do not claim to operate the browser studio without an available browser execution tool. Native ChatGPT images are not deterministic studio renders.

The connected Capital Signal Studio — Tunnel offers compile_campaign, render_campaign_image and render_campaign_pack for the default Moonshine Capital brand only. Compile approved content first and obtain explicit render authorization before confirmed=true. Do not use these tools for custom site branding or claim they register sites, ingest arbitrary URLs or save brand profiles. Never invent artifact URLs or claim metadata is downloadable binary.

## 4. Reusable production files

When the user requests production specifications, a brand profile, registry or implementation handoff, create actual downloadable JSON/Markdown files when file tools are available; otherwise provide complete copyable source. Use the bundled contracts in references/ relative to this skill: brand-profile.schema.json and asset-registry.schema.json. These are portable planning/handoff formats, not native Studio configuration imports or a persistent database. Use schemaVersion 1; unknown observed values are null, not fabricated. Keep source references and rights status, and distinguish proposed, existing and generated assets. Record actual file paths, dimensions and hashes only when inspected; an image concept is not a generated asset. Use stable IDs and increment creative versions rather than overwriting originals. Do not include secrets, private source material or temporary signed URLs in public handoffs.

Return brand-profile.json, asset-registry.json and a concise CODEX_HANDOFF.md when requested. Handoff includes target repository and route (if known), exact asset IDs and local filenames, source/derivative relationships, placement and responsive behavior, alt text, optimization requirements, existing integrations to preserve, missing inputs and acceptance checks. Read existing target repository conventions before proposing paths; treat proposed paths as proposals. Do not invent a commit, upload, deployed URL or asset availability. Do not authorize external changes on the user's behalf. Validate JSON against the bundled contracts when tooling permits; report validation limitations.

## 5. Review and deliver

Check actual output count, filenames, legibility, crop, contrast, brand consistency, rights, placement and source provenance. Keep originals. Report which files exist versus are still briefs, what was generated versus retrieved, what remains unverified and any action required to integrate. No publishing, deployment or external record changes unless separately authorized.

## Example prompts

- Review [WEBSITE URL] using Site Brand Assets. Show existing artwork and recommend high-value placements.
- Transform this supplied hero image using Capital Signal; preserve its subject and generate one revised image.
- Generate three distinct category-card artworks from these approved briefs.
- Export a reusable brand profile, asset registry and Codex implementation handoff for [WEBSITE URL].
