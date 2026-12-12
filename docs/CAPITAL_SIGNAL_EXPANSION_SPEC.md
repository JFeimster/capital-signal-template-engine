# Capital Signal Studio — Product Expansion Specification

Preserves all nine sections of the December 11 roadmap. The existing task registry remains the execution source of truth. This document describes proposed functionality, not implemented features.

## 1. Studio workstation redesign

**Tasks:** CS-014, CS-004, CS-017

### requirements

- Keep black/electric-green identity; compact icon navigation for Studio, Campaigns, Templates, Assets, AI Assist, Exports.
- Searchable visual library in collapsible/resizable left panel; category filters and visual cards.
- Persistent center canvas with zoom, fullscreen, safe-area and fit diagnostics; no stacked campaign form pushing preview below fold.
- Right inspector tabs Message, Layout, Typography, Image, Brand; contextual controls, collapsible advanced settings; replace long native dropdowns with visual cards or searchable pickers where appropriate.
- Bottom output filmstrip; separate campaign workspace; asset drawer; sticky export action and dedicated export panel.
- Keyboard shortcuts, undo/redo, responsive mobile behavior; preserve working editor, workspace revisions, template selection, brand controls and exports.

### design

```json
{
  "navigation": [
    "Studio",
    "Campaigns",
    "Templates",
    "Assets",
    "AI Assist",
    "Exports"
  ],
  "left": [
    "Search",
    "Category filters",
    "Template thumbnails"
  ],
  "center": [
    "Design",
    "Campaign",
    "Formats",
    "Preview",
    "Persistent canvas",
    "Variant filmstrip"
  ],
  "right": [
    "Message",
    "Layout",
    "Typography",
    "Image",
    "Brand"
  ],
  "top": [
    "Campaign name",
    "Save",
    "Export"
  ],
  "example": {
    "headline": "WHAT ACTUALLY HELPS?",
    "format": "1280 × 720",
    "required": [
      "whole-word wrapping",
      "subject head visible",
      "safe area"
    ]
  }
}
```

**Acceptance:** Canvas visible initially; every existing control remains reachable; template and format switching does not require scrolling past forms.

## 2. Expanded template families

**Tasks:** CS-020, CS-021, CS-022, CS-023, CS-024, CS-026

### groups

```json
{
  "Marketing & Content": [
    "Lead magnets",
    "Community announcements",
    "Email headers",
    "Infographics",
    "Comparison graphics",
    "Vertical video overlays"
  ],
  "Conversion & Funnels": [
    "Landing-page heroes",
    "Funnel section graphics",
    "CTA banners",
    "Application-page artwork",
    "Offer comparison cards",
    "Thank-you page graphics"
  ],
  "Partners & Affiliates": [
    "Co-branded offers",
    "Partner recruitment",
    "Onboarding heroes",
    "Referral workflow",
    "Partner spotlights",
    "Resource vault covers",
    "Affiliate media kits"
  ],
  "Products & Tools": [
    "SaaS showcases",
    "Calculator cards",
    "Assessment cards",
    "Integration announcements",
    "API/MCP product cards",
    "Product screenshot frames"
  ],
  "Sales & Operations": [
    "Company one-pagers",
    "Partner introductions",
    "Proposal covers",
    "Discovery worksheets",
    "Process diagrams",
    "Email signatures"
  ],
  "Trust & Results": [
    "Testimonials",
    "Verified funding outcomes",
    "Evidence-backed case studies",
    "Milestones",
    "Before-and-after comparisons"
  ]
}
```

### requirements

- Preserve all 11 current families and IDs; reuse approved brand art and existing renderer.
- Landing Page & Funnel Kit: desktop/mobile heroes, benefit sections, offer cards, CTA graphics, social previews, draft copy and responsive HTML sections for Wix/Vercel/Tally. Real forms and buttons are HTML, not flattened graphics.
- Affiliate Marketing Kit: co-branding, referral links, QR codes, captions, email swipe copy, partner personalization and PCC handoff.
- Product Launch Kit: announcements, features, screenshot frames, emails and posts from existing apps, tools, calculators, plugins.
- Sales Enablement Kit: introductions, proposals, referral instructions and editable collateral. Proof claims require evidence.

**Acceptance:** New families have real renderable configurations, compatible formats and meaningful variations; no replacement of existing families.

## 3. Formats and output profiles

**Tasks:** CS-020, CS-024, CS-025

### formats

```json
[
  [
    "Websites",
    "Desktop hero 1920×960; mobile hero 1080×1350; section banner 1600×600"
  ],
  [
    "Product directories",
    "Product card 1200×900; resource tile 1200×675; app screenshot frame"
  ],
  [
    "Video",
    "Vertical overlay 1080×1920; title card; lower third; end screen"
  ],
  [
    "Email",
    "Newsletter header; promotional banner; HTML signature"
  ],
  [
    "Communities",
    "Group cover; announcement; profile spotlight"
  ],
  [
    "Publications",
    "Guide cover; ebook cover; newsletter artwork"
  ],
  [
    "Documents",
    "US Letter; A4; one-page sales sheet"
  ],
  [
    "Presentations",
    "Widescreen 16:9; cover; slide assets"
  ],
  [
    "Applications",
    "Empty state; onboarding screen; dashboard banner"
  ],
  [
    "Advertising",
    "Display banners; responsive ad bundles"
  ],
  [
    "Partner marketing",
    "Co-branded banners; referral cards; QR graphics"
  ]
]
```

### exports

- PNG
- JPEG
- WebP
- Transparent PNG
- SVG where truly vector/editable
- PDF
- DOCX
- PPTX
- HTML/CSS
- JSON
- CSV
- ZIP

### requirements

- Separate template family (purpose), format (dimensions/file type), output pack (coordinated deliverables).
- Proposed dimensions are design presets, not verified platform upload specifications; configure platform safe areas independently.
- Keep Canvas for raster graphics; use specialized exporters and existing editable source templates for documents/presentations/HTML. Never claim flattened imagery is editable.

**Acceptance:** Format registry identifies compatible families, file types, aspect ratios, safe-area rules and exporter capabilities.

## 4. Smart formatting engine

**Tasks:** CS-015, CS-016, CS-017

### requirements

- Deterministic measured text fitting, whole-word wrapping, balanced headline lines, minimum/maximum font sizes; prevent orphaned letters.
- Maintain logo proportions; use normalized image focal points, protected subject/face regions, optional detection and manual positioning.
- Responsive text/image/CTA regions for landscape, square, portrait, story; independently compose each output instead of stretching one image.
- Collision detection via element bounds; platform safe areas; content hierarchy and secondary-element omission; contrast and clipping diagnostics.
- Batch optimization across selected outputs; lock user-positioned elements; per-format overrides; adaptive/strict/manual modes.
- AI handles semantic shortening and art direction; deterministic renderer handles measurement and geometry.

### layout Modes

- adaptive
- strict
- manual

### rules

- preserveWholeWords
- autoFitHeadline
- maintainLogoProportions
- protectSubject
- respectSafeAreas
- reflowComposition
- detectOverlap
- preserveManualOverrides

**Acceptance:** The screenshot example no longer splits ACTUALLY or cuts off the founder head; representative formats pass fit diagnostics and locked fields persist.

## 5. Integrated AI Creative Assistant

**Tasks:** CS-018, CS-002, CS-007, CS-004

### actions

```json
{
  "Message": [
    "Improve headline",
    "Shorten for selected format",
    "Generate five hooks",
    "Make more irreverent",
    "Optimize CTA",
    "Adapt to target audience"
  ],
  "Art direction": [
    "Suggest composition",
    "Recommend typography",
    "Improve visual hierarchy",
    "Generate alternative creative direction"
  ],
  "Campaign": [
    "Expand into a campaign",
    "Repurpose for affiliates",
    "Generate a seven-day sequence",
    "Suggest complementary assets"
  ],
  "Formatting": [
    "Fix text overflow",
    "Optimize all formats",
    "Recommend image placement",
    "Simplify layout"
  ]
}
```

### roles

- Copywriter
- Creative director
- Campaign strategist
- Format optimizer
- Affiliate assistant
- Product marketer
- Content repurposer
- Brand guardian

### requirements

- Embed existing prompt builder contextually; use canonical 27 presets and active campaign fields; retain compile-only/export fallback.
- Return structured validated patches with preview/diff/apply/undo, field locks, allowed enum values and no automatic rendering or publication.
- Reuse existing MCP connection for ChatGPT/Codex workflows; browser-native calls need secure server-side integration, never expose keys or assume tunnel is browser-accessible.

### patch Example

```json
{
  "action": "revise_creative",
  "changes": {
    "headline": "Build. Partner. Grow.",
    "layout": "split-left",
    "background": "gradient",
    "weight": 900
  },
  "preserve": [
    "logo",
    "destination_url",
    "brand"
  ],
  "auto_fit": true
}
```

**Acceptance:** Assistant can propose and apply valid changes while preserving locked fields and separate approval states.

## 6. Campaign export packs

**Tasks:** CS-003, CS-012, CS-025, CS-024

### packs

```json
{
  "Affiliate recruitment": [
    "social graphics",
    "story",
    "recruitment copy",
    "email",
    "application CTA"
  ],
  "Affiliate co-branding": [
    "partner graphics",
    "unique referral URL",
    "QR code",
    "swipe copy"
  ],
  "Funding offer": [
    "promotional graphics",
    "offer copy",
    "email banner",
    "landing artwork"
  ],
  "Product launch": [
    "product cards",
    "screenshots",
    "announcement graphics",
    "feature highlights"
  ],
  "Newsletter distribution": [
    "edition cover",
    "article image",
    "social promotion",
    "email header"
  ],
  "Video promotion": [
    "thumbnail",
    "vertical overlay",
    "promotional post",
    "title card"
  ],
  "Landing page": [
    "desktop/mobile heroes",
    "CTA sections",
    "benefit graphics",
    "HTML components"
  ],
  "Partner onboarding": [
    "welcome graphics",
    "launch roadmap",
    "resource cover",
    "referral instructions"
  ],
  "Sales enablement": [
    "introduction sheet",
    "proposal cover",
    "discovery worksheet",
    "follow-up copy"
  ],
  "Case study": [
    "evidence brief",
    "approved outcome graphics",
    "article artwork"
  ],
  "Event promotion": [
    "event banner",
    "social posts",
    "speaker spotlight",
    "reminder graphics"
  ],
  "Brand launch": [
    "social covers",
    "logos",
    "brand profile graphics",
    "website artwork"
  ],
  "Integration launch": [
    "tool showcase",
    "integration diagram",
    "API/MCP announcement",
    "guide cover"
  ]
}
```

### zip Structure

- campaign.json
- manifest.json
- graphics/landscape.png
- graphics/portrait.png
- graphics/square.png
- graphics/story.png
- copy/linkedin.md
- copy/facebook.md
- copy/instagram.md
- copy/email.md
- web/hero.webp
- web/metadata.json
- editable/creative-config.json
- README.md

### requirements

- Business-objective packs, not just dimensions; include alt text, copy, provenance and approved destination; respect existing API limits and chunk where needed.
- Preserve existing pack exports; no secrets, automatic paid rendering or distribution.

**Acceptance:** Each pack has a defined output list, manifest and appropriate exporter; existing five profiles remain functional.

## 7. Archive classification and selective import

**Tasks:** CS-019, CS-026, CS-020

### archive

```json
{
  "name": "Capital Signal(4).zip",
  "reportedFiles": 212,
  "reportedSizeMB": 105,
  "reportedContactSheetAssets": 59,
  "sourceStatus": "Prior review figures; reconcile against actual ZIP before importing; asset numbers below are source-review labels, not verified file paths."
}
```

### collections

```json
[
  [
    "Brand Profile Pack",
    "01–12",
    "Creative reference examples"
  ],
  [
    "Founder",
    "13–15",
    "Reusable artwork if not registered"
  ],
  [
    "Product Templates",
    "16–17",
    "Product family references"
  ],
  [
    "Marketing Templates",
    "18–40",
    "Visual examples"
  ],
  [
    "Web & App Assets",
    "41–46",
    "Optimized artwork and layout references"
  ],
  [
    "Product & Resource Library",
    "47–52",
    "Product/resource template references"
  ],
  [
    "Partner & Community Assets",
    "53–58",
    "Partner enablement and community"
  ],
  [
    "Sales & Operations Collateral",
    "59–64",
    "Editable sources and previews"
  ],
  [
    "Verified Results",
    "65–70",
    "Restricted draft templates"
  ],
  [
    "Brand Masters",
    "Various",
    "Authoritative brand source"
  ]
]
```

### priority Assets

```json
[
  [
    "31",
    "Lead magnet showcase"
  ],
  [
    "41–42",
    "Desktop/mobile funding heroes"
  ],
  [
    "43",
    "Funding/partner routing"
  ],
  [
    "47–52",
    "Product/resource library"
  ],
  [
    "53–58",
    "Partner/community"
  ],
  [
    "59–64",
    "Sales operations"
  ],
  [
    "65–70",
    "Verified results"
  ]
]
```

### classes

- brand_asset
- visual_reference
- renderable_template
- editable_source
- campaign_example
- restricted_draft

### requirements

- Hash-deduplicate against current assets, register optimized previews with stable IDs and provenance; preserve masters outside public app where appropriate.
- Reuse available rebuild scripts and editable design sources; flattened PNG/WebP is reference/artwork, not editable template.
- Verified Results evidence register was reported empty; treat as restricted draft pending evidence and permission. Never publish private evidence.
- Do not upload full archive into production. Import only approved, relevant assets; retain source path and eligibility in manifest.

**Acceptance:** Selective import manifest includes source, hash, classification, preview, rights/eligibility and target family; draft proof cannot be released without evidence.

## 8. Ecosystem integration

**Tasks:** CS-010, CS-011, CS-023, CS-027, CS-013

### integrations

```json
{
  "Moonshine Capital / Wix": "Blog, offers, community artwork",
  "Partner Command Center": "Personalized affiliate kits and approved resource handoff",
  "Universal Offer Registry": "Campaign briefs from approved offer metadata",
  "The Funding Agency Blueprint": "Newsletter and editorial packs",
  "BrokerFlow AI": "Product demonstrations and workflow illustrations",
  "AI Loan Broker Stack": "Tool showcases and integration announcements",
  "Vercel websites": "Responsive website artwork and web sections",
  "Tally": "Funnel and application artwork"
}
```

### requirements

- One creative engine for multiple properties; use existing adapters, auth, storage and registries.
- Source content → campaign brief → Studio/AI/layout → export → approved consumer handoff. No duplicate dashboards, credentials or campaign stores.
- Maintain applicant versus partner routing, attribution and partner isolation; publication separately authorized.

**Acceptance:** Approved packages can be referenced by existing consumers using stable IDs and manifest URLs without recreating infrastructure.

## 9. Development backlog and execution

**Tasks:** CS-001, CS-002, CS-003, CS-004, CS-005, CS-006, CS-007, CS-008, CS-009, CS-010, CS-011, CS-012, CS-013, CS-014, CS-015, CS-016, CS-017, CS-018, CS-019, CS-020, CS-021, CS-022, CS-023, CS-024, CS-025, CS-026, CS-027

### requirements

- Canonical tasks/capital-signal-tasks.json and TASKS.md remain source of truth; preserve 27 tasks and statuses.
- Coordinate BATCH-04 + BATCH-01 first; then BATCH-05 + BATCH-02; then BATCH-06 + BATCH-03. Respect task dependencies, not batch numbering.
- Fix shared renderer and workspace before expanding families; no repetitive audits; targeted tests only; separate render/publish authorization.

**Acceptance:** All nine specification sections linked to existing task IDs; task statuses change only after implementation.
