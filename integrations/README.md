# Content-to-Campaign (Phase 5)

One structured payload → existing render request → PNG/JPEG or campaign ZIP. No new API or storage.

## Browser workflow

In Campaign workspace paste an individual example from examples/content-campaigns.json into Structured content JSON. Change the example destination URL to the actual reviewed content URL. Click **Build content campaign**. Review headline, CTA, brand and format pack. Save a workspace revision or export the ZIP/request. Existing Apply content remains the legacy partial import.

## Automation workflow

Use the five inputs article, newsletter, video, offer, community. Required: type, title (or headline), absolute HTTP(S) url (or destinationUrl). Optional: campaignName, campaignId, subtitle/description, category, cta, format. The adapter never fetches URLs, invents claims, or publishes anything. All examples use the site homepage as a placeholder, not verified article/video links. Map a reviewed Wix article, Notion newsletter, video metadata, registry offer or group post into these fields. Brand defaults to Moonshine Capital; adjust in studio for other brands.

Node 22, npm ci --ignore-scripts:

    node integrations/campaign.mjs --request content.json request.json
    node integrations/campaign.mjs --render content.json campaign.zip
    node integrations/campaign.mjs --verify

For production use set CAPITAL_SIGNAL_API_KEY in the caller's environment or secure server-side credential store. Never include the key in payloads, browser code, Git or logs. --render writes a new ZIP only; --verify performs one PNG request and one JPEG ZIP request and checks content type, signatures, PNG dimensions, manifest identity, byte counts, CRC and expected output dimensions. The --verify campaign is an internal synthetic test, not a publication. Local --request mode doesn't require credentials.

For external automation, POST compiled JSON to /api/batch with bearer auth; route each manifest channel to the intended review workflow. Use /api/render with a one-output request for single images. Binary output is not a public URL. Publishing and source connectors are separate authorized steps. Limits: five outputs, 10M pixels, 2 MB input, 4 MB output. Default JPEG minimizes response size. Do not blindly retry paid/compute-consuming requests; inspect errors first. External integration credential setup is not included.

## Mapping
| Source | Input | Outputs |
| --- | --- | --- |
| Wix blog | article | blog OG, newsletter social, community square, portrait feed, story |
| Funding Agency Blueprint | newsletter | edition cover, feed, community, story |
| Moonshine Capital TV | video | thumbnail, square |
| Offer registry | offer | landscape offer, portrait, story |
| Wix Groups | community | square, portrait, share landscape |

These are working preset dimensions from the existing registry, not platform upload requirements. Review images and financing claims before publication.
