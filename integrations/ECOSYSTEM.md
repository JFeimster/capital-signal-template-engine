# Ecosystem bridge

Use the existing renderer; no new service or database. The source adapter accepts reviewed marketing metadata, maps it to the existing five profiles, and returns both the browser-compatible campaign input and the existing render request. No network call or render occurs.

`node integrations/ecosystem-cli.mjs --prepare examples/ecosystem-source.json brief.json`

Import the `campaign` object into Studio's Structured content JSON or pass the `renderRequest` to the existing authenticated API after explicit approval. The example defaults to approvedForMarketing:false; review the content and explicitly set true in a working copy before preparing it.

Supported source IDs: wix-article, wix-community, funding-agency-blueprint, moonshine-capital-tv, offer-registry, brokerflow-ai, ai-loan-broker-stack, vercel-site, tally-funnel, partner-command-center. Source IDs and metadata must be supplied by the existing owner or connector. No live source synchronization is installed by this bridge. Product and funnel profiles reuse existing article/offer layouts until expanded families ship.

For an already approved public partner package, `--handoff` accepts campaignId, title, packageUrl, audience (array), approvedForPartnerUse:true and visibility:"public". The returned object matches PCC's existing lib/resource-catalog.ts shape. It does not publish or upload a package. Private resources must use PCC's authenticated assignment workflow. Never include borrower details, credentials, or private partner data.

PCC's existing resource catalog can link to Studio as a draft creation tool. No automatic posting, lead routing changes, or new storage.
