# Capital Signal Studio — Campaign Playbook

> Planning library for Moonshine Capital. Derived from the supplied **Affiliate Recruitment Campaigns.md** and expanded with proposed campaigns for other business goals. This is not evidence that all campaign types, templates or channels are natively supported by the renderer.

## Recommended location

`capital-signal-template-engine/docs/campaigns/CAPITAL_SIGNAL_CAMPAIGN_PLAYBOOK.md` for documentation; `campaigns/capital-signal-campaign-registry.json` for the preset library; `tools/capital-signal-prompt-builder.html` for the optional local builder. Confirm existing repo structure before committing.

## Operating workflow

1. Select a campaign, audience and destination.
2. Validate the offer, approved claims, referral terms and destination.
3. Compile using the existing Capital Signal Studio MCP connection; ask for actual supported templates and outputs.
4. Review campaign copy and proposed assets.
5. Render only after explicit authorization.
6. Publish or distribute only after separate explicit authorization.

## Universal compile-only prompt

```text
Use Capital Signal Studio to compile a Moonshine Capital campaign.
Campaign type: {campaign_type}
Category: {category}
Headline: {headline}
Description: {description}
Audience: {audience}
CTA: {cta}
Destination: {destination_url}
Requested distribution channels: {channels}
Proposed outputs: {outputs}
Use existing approved Moonshine Capital branding and production templates.
Report actual supported template IDs, channels and output formats from the connected engine.
Present campaign copy and an approval checklist.
Do not render, publish, distribute, or alter external records.
```

## Rendering authorization prompt (separate step)

```text
PROCEED — Render only the reviewed campaign {campaign_id} with Capital Signal Studio.
Use the exact approved copy, destination, and confirmed supported output variants.
Set confirmed=true only for the approved render action.
Return verified download links. Do not publish or distribute.
```

## Campaign registry

### Affiliate

**Stop Applying for Jobs. Start Creating Deals.** (`affiliate-aspiring-brokers`)
Audience: Career changers, entrepreneurs, side hustlers. Build an independent business connecting entrepreneurs with capital. CTA: **Become a Funding Partner**.

**Your Clients Need Capital. You Need Another Revenue Stream.** (`affiliate-professional-referrals`)
Audience: Accountants, consultants, insurance agents, business coaches. Connect existing clients with business funding solutions and explore eligible referral commissions. CTA: **Explore Partnership Opportunities**.

**Build a Funding Agency. Not Another Full-Time Job.** (`affiliate-ai-agency`)
Audience: AI entrepreneurs and agency owners. Combine alternative finance, AI tools and automated workflows to build a modern funding business. CTA: **Get the Agency Blueprint**.

**Your Next Mission Doesn’t Require a Uniform.** (`affiliate-veterans`)
Audience: Veterans and transitioning service members. Apply leadership, discipline and relationship-building skills to entrepreneurship. CTA: **Explore the Opportunity**.

**Stop Letting Declined Deals Die.** (`affiliate-existing-brokers`)
Audience: Loan brokers and ISOs. Expand your funding network and explore additional solutions for underserved business clients. CTA: **Expand Your Funding Network**.

**Monetize the Business Audience You’ve Already Built.** (`affiliate-affiliate-marketers`)
Audience: Publishers, creators and affiliate marketers. Introduce relevant capital-access solutions to your existing audience. CTA: **Become an Affiliate Partner**.

**Not Every Deal Needs a Mortgage.** (`affiliate-real-estate`)
Audience: Realtors, mortgage brokers and CRE professionals. Explore financing options for business owners and investors beyond traditional mortgages. CTA: **Explore Funding Partnerships**.

**Congratulations. Your Side Hustle Has a Side Hustle.** (`affiliate-side-hustle`)
Audience: Gig workers and independent entrepreneurs. Turn existing business relationships into potential funding referrals. CTA: **Make Your Network Work**.

**Your Network Is an Untapped Revenue Stream** (`affiliate-untapped-network`)
Audience: Independent entrepreneurs and referral professionals. Connect business owners with capital-access solutions and earn eligible referral commissions through Moonshine Capital. CTA: **Become a Funding Partner**.

### Funding

**Growth Doesn’t Wait for a Bank Appointment.** (`funding-working-capital`)
Audience: Established small-business owners. Explore business working-capital options matched to your needs and eligibility. CTA: **Explore Funding Options**.

**The Right Equipment Shouldn’t Put Growth on Hold.** (`funding-equipment`)
Audience: Operators planning equipment purchases. Explore financing options for essential business equipment. CTA: **Explore Equipment Financing**.

**Revenue Is Coming. Bills Are Already Here.** (`funding-cash-flow`)
Audience: Revenue-generating SMBs. Explore financing options that may help manage timing gaps in business cash flow. CTA: **See Funding Options**.

### Broker

**A Decline Isn’t Always the End of the Deal.** (`broker-declined-deals`)
Audience: Commercial finance brokers and referral partners. Explore additional funding pathways for clients who do not fit a particular lender. CTA: **Explore Broker Partnerships**.

**More Funding Options. Fewer Dead Ends.** (`broker-partner-stack`)
Audience: Brokers, consultants and ISOs. Build a broader partner network for different business financing needs. CTA: **Expand Your Network**.

### Newsletter

**Your Funding Agency Just Got Smarter.** (`newsletter-funding-blueprint`)
Audience: Solo brokers and agency builders. Practical systems and AI workflows for modern funding professionals. CTA: **Read The Funding Agency Blueprint**.

**Your Funding Agency Just Got Two AI Employees.** (`newsletter-ai-employees`)
Audience: Funding agency operators. Explore practical AI workflows for intake, follow-up and operating leverage. CTA: **Read the Edition**.

### Video

**The Business Funding Industry, Explained.** (`video-loan-broker-training`)
Audience: Aspiring funding partners. Learn how funding intermediaries connect businesses with capital-access solutions. CTA: **Watch the Training**.

### Lead Magnet

**Launch Your Funding Agency With a System.** (`lead-magnet-agency-checklist`)
Audience: New and aspiring brokers. Get a practical operating checklist for intake, follow-up and partner routing. CTA: **Get the Checklist**.

### Community

**Build With Other Capital Operators.** (`community-capital-operators`)
Audience: Entrepreneurs and partners. Connect with entrepreneurs exploring funding, affiliate partnerships and AI-powered operations. CTA: **Join the Community**.

### Event

**Better Business Conversations Start Here.** (`event-business-conversations`)
Audience: Local entrepreneurs and referral professionals. Meet other operators and discuss funding, referrals and business growth. CTA: **See Event Details**.

### Product

**Know Your Funding Options Before You Apply.** (`product-fundability`)
Audience: Business owners exploring capital. Explore a practical funding-readiness assessment and next steps. CTA: **Assess Your Options**.

### Education

**Build an AI-Powered Loan Broker Stack.** (`education-broker-ai-stack`)
Audience: Funding brokers and automation builders. Explore tools and workflows that support intake, follow-up, research and operations. CTA: **Explore the AI Stack**.

## Suggested recurring rotations

| Day | Focus | Example |
|---|---|---|
| Monday | Funding education | Working-capital explainer |
| Tuesday | Affiliate recruitment | Professional referrals |
| Wednesday | Newsletter repurposing | Funding Agency Blueprint |
| Thursday | Broker partnerships | Declined deals |
| Friday | Product or lead magnet | Fundability assessment |
| Saturday | Video or community | Broker training |
| Sunday | Event or operator story | Business conversations |

## Compliance and operational guardrails

- No guaranteed approvals, earnings, funding speed or referral payouts.
- Verify affiliate eligibility and compensation terms for each partner and jurisdiction.
- Never imply that a proposed product or workflow is already deployed.
- Keep direct funding applicant and partner recruitment destinations separate.
- Validate claims and linked landing pages before distribution.
- Source file had eight affiliate concepts and seven-day recruitment rotation; non-affiliate examples in this package are proposed extensions.

## Additional Affiliate Recruitment presets (five requested additions)

**Your Network Is an Untapped Revenue Stream** (`affiliate-direct-recruitment`)
Audience: Independent entrepreneurs and referral professionals. Connect business owners with capital-access solutions and earn eligible referral commissions through Moonshine Capital. CTA: **Become a Funding Partner**.

**How to Build an AI-Powered Funding Agency** (`affiliate-educational-recruitment`)
Audience: AI entrepreneurs, agency owners and aspiring brokers. Explore the systems, funding partners, and AI workflows behind an independent funding agency. CTA: **Get the Agency Blueprint**.

**Your Next Mission Doesn't Require a Uniform** (`affiliate-veteran-entrepreneurship`)
Audience: Veterans and transitioning service members. Apply leadership, discipline and relationship-building skills to entrepreneurship. CTA: **Explore the Opportunity**.

**Stop Letting Declined Deals Die** (`affiliate-broker-network-expansion`)
Audience: Commercial finance brokers and ISOs. Expand your funding network and explore additional financing options for underserved business clients. CTA: **Expand Your Funding Network**.

**Build With Other Capital Operators** (`affiliate-community-growth`)
Audience: Entrepreneurs and referral professionals. Connect with entrepreneurs exploring funding, partnerships, AI and agency growth. CTA: **Join the Community**.

These five are preserved as separate selectable presets even where a headline overlaps an original campaign. The original 22 entries remain unchanged.
