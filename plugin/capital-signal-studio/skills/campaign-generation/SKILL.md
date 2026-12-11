---
name: campaign-generation
description: "Use when generating approved campaign images or packs."
---

# campaign-generation

Compile first if needed. Obtain explicit authorization unless already provided. Call render_campaign_image with a valid channel and confirmed=true, or render_campaign_pack with confirmed=true. JPEG is the default. Return actual artifact metadata; expose binary only if supported. Never invent links or retry without approval. If the host cannot download the binary, use the documented CLI fallback.
