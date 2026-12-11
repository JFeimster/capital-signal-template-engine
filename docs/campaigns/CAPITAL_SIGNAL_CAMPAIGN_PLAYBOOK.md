# Capital Signal Campaign Playbook

This playbook accompanies [the campaign prompt builder](../../tools/capital-signal-prompt-builder.html) and the [campaign registry](../../campaigns/capital-signal-campaign-registry.json). The registry is the canonical source of campaign presets; the builder loads it directly.

## Workflow

1. Select a campaign category and a specific preset.
2. Review headline, audience, description, CTA, and destination.
3. Copy or save the generated prompt.
4. Run it with the connected Capital Signal Studio plugin to **compile** the campaign.
5. Review proposed creative outputs, copy, destination, compliance and channel-specific crops.
6. Authorize rendering separately. Distribution or publication always requires separate approval.

## Affiliate recruitment — featured presets

| Preset | Headline | CTA |
| --- | --- | --- |
| Direct affiliate recruitment | Your Network Is an Untapped Revenue Stream | Become a Funding Partner |
| Educational recruitment | How to Build an AI-Powered Funding Agency | Get the Agency Blueprint |
| Veteran entrepreneurship | Your Next Mission Doesn't Require a Uniform | Explore the Opportunity |
| Broker network expansion | Stop Letting Declined Deals Die | Expand Your Funding Network |
| Community growth | Build With Other Capital Operators | Join the Community |

Additional affiliate presets cover aspiring brokers, professional referrals, affiliate marketers, real estate professionals, and side hustlers.

## Other campaign categories

Business Funding, Broker Partnerships, Newsletters, Video Marketing, Lead Magnets, Community, Events, Product Promotions, and Education. Each has at least one reusable registry preset.

## Prompt template

```text
Use Capital Signal Studio to compile a Moonshine Capital campaign.

Campaign type: [offer/article/newsletter/video/community]
Category: [category]
Headline: [headline]
Description: [description]
Audience: [audience]
CTA: [call to action]
Destination: [verified URL]
Suggested distribution channels: [channels]
Additional instructions: [notes]

Use approved Moonshine Capital branding and existing templates.
Present the compiled campaign, copy, compliance considerations and supported outputs.
Do not render, publish, distribute or spend credits without separate explicit authorization.
```

## Operating safeguards

- Suggested channels are distribution plans, not guarantees of native export support.
- Never promise funding approval, commission amounts or earnings.
- Confirm offer eligibility and partner compensation before using specific claims.
- Verify all landing pages and review crops before distribution.
- The builder is a planning tool; it does not call rendering APIs or publish anything.
- The existing studio, renderer, plugin and MCP tunnel are unchanged by this addition.
