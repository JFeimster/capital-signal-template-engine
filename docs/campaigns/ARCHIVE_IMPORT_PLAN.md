# Selective Archive Import Plan

Source: Capital Signal(4).zip. This is the import specification, not an import log. Prior review counts and numbered references require reconciliation against the original archive during CS-019.

| Collection | Reference | Treatment |
|---|---|---|
| Brand Profile Pack | 01–12 | Creative reference examples |
| Founder | 13–15 | Reusable artwork if not registered |
| Product Templates | 16–17 | Product family references |
| Marketing Templates | 18–40 | Visual examples |
| Web & App Assets | 41–46 | Optimized artwork and layout references |
| Product & Resource Library | 47–52 | Product/resource template references |
| Partner & Community Assets | 53–58 | Partner enablement and community |
| Sales & Operations Collateral | 59–64 | Editable sources and previews |
| Verified Results | 65–70 | Restricted draft templates |
| Brand Masters | Various | Authoritative brand source |

## Priority references

- 31: Lead magnet showcase
- 41–42: Desktop/mobile funding heroes
- 43: Funding/partner routing
- 47–52: Product/resource library
- 53–58: Partner/community
- 59–64: Sales operations
- 65–70: Verified results

## Classification and safeguards

- Hash-deduplicate against current assets, register optimized previews with stable IDs and provenance; preserve masters outside public app where appropriate.
- Reuse available rebuild scripts and editable design sources; flattened PNG/WebP is reference/artwork, not editable template.
- Verified Results evidence register was reported empty; treat as restricted draft pending evidence and permission. Never publish private evidence.
- Do not upload full archive into production. Import only approved, relevant assets; retain source path and eligibility in manifest.

## Proposed manifest record

```json
{
  "id": "stable-asset-id",
  "source_path": "",
  "sha256": "",
  "classification": "visual_reference",
  "preview_path": null,
  "template_id": null,
  "editable_source": null,
  "rights_status": "pending",
  "publication_eligibility": "draft",
  "evidence_ref": null
}
```

See CS-019 and CS-026. No archive binaries were imported as part of this specification capture.
