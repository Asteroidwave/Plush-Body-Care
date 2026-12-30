# Higgsfield: how it works for this job

Researched Dec 30, 2026 by Claude Code. Each point names its source. Higgsfield changes often: check the page again before relying on a price or a model name. Nothing here has been tried in Sandy's account yet.

"Checked by eye" means Claude opened Higgsfield's own page on Dec 30, 2026 and read it. "Reported" means a research pass read it and Claude has not opened the page itself.

## Can Claude work with Higgsfield directly?

Yes. Checked by eye on Higgsfield's help pages, both updated Dec 26, 2026: [how to connect](https://higgsfield.ai/creator-hub/help-center/integrations/how-do-i-connect-higgsfield-to-ai-agent) and [what the connector is](https://higgsfield.ai/creator-hub/help-center/integrations/what-is-higgsfield-mcp).

| Way | How it is set up | What it spends |
|---|---|---|
| **Connector in the Claude app** (claude.ai, Claude Desktop, Cowork) | In Claude, open Connectors (claude.ai/customize/connectors), choose *Add custom connector*, name it Higgsfield, paste `https://mcp.higgsfield.ai/mcp`, then sign in with the Higgsfield account. No key is needed. | The plan's credits, at the website's rates. The plan's Unlimited models and free generations also work here. |
| **Claude Code** (this kind of chat) | Higgsfield's command-line tool: `npm i -g @higgsfield/cli`, then `higgsfield auth login` (the owner of the account signs in, in the browser window that opens), then `npx skills add higgsfield-ai/skills`. | The plan's credits. Unlimited does not apply: every picture is charged. |
| **API** | A separate developer account with its own prepaid balance. | Not the plan. Not needed for this job. |

- It needs "an active Higgsfield subscription". No plan is named, so Plus qualifies.
- What Claude can do through it: make pictures on a model you name, use saved products (Elements) and past pictures as references, upscale, remove a background, extend a picture to a new shape, and check the credit balance. Marketing Studio's full template library is on the website only.
- **There is no spending cap.** Tell Claude a credit limit in the chat, and ask it to state the cost before each run.
- The sign-in is Sandy's account. She or Brian signs in; an agent does not type the password.
- **Date to watch.** From Jan 1, 2027 Higgsfield's connector only accepts apps that support a newer sign-in method (the page calls it CIMD). If the connector stops working after that date, update the Claude app and sign in again.
- Using Higgsfield through a connector falls under its Developer Terms: the account owner is responsible for what an agent makes.

**What this changes.** Claude can write the prompt, run it, look at the result, check the label and try again, all in one chat. That removes the copying back and forth. It does not remove the checking: every picture still has to be compared with the real bottle.

## The Plus plan

Reported, from Higgsfield's [pricing page](https://higgsfield.ai/pricing.md) (US prices, Dec 30, 2026).

- US$59 a month (US$47 the first month), or US$360 for a year.
- 1,200 credits a month. They do not roll over.
- Unlimited for a year on: Nano Banana (the original), Seedream 4.5, Seedream 5.0 Lite, Kling Image 4.0 at 2K, Flux.2 Pro at 2K.
- No visible watermark. Commercial use is allowed.
- Cost of one picture, where Higgsfield has stated it: Nano Banana Pro 2 credits (4 at 4K); Flux.2 Pro 1; Marketing Studio product shot 1.5 or 3.5. The exact cost shows on the Generate button. The costs of the newest models (Nano Banana 3 and 2.1, GPT Image 2.6, Seedream 5.5) were not confirmed.
- At 2 credits a picture, 1,200 credits is about 600 pictures a month. Credits are not the limit; checking time is.

## The problem particular to Knock

Seen on Knock's own Instagram on Dec 30, 2026 (`research/food-aesthetic-study.md`).

- The Melt in Body Toner is a **silver can-shaped bottle** with a coloured cap. The brand says it is recycled plastic with a metal look. "Knock," is **raised on the body** near the base, with no ink. The product name and scent are small printed lines above it. The Seoul Vanilla bottle has large red retro lettering.
- The Firming Body Butter is a tin-look jar with a rust-red lid and "Caramelt" in script.
- A mirror-like silver surface shows whatever is around it, and raised lettering has no ink. Both are harder for a picture model than a flat paper label. Expect more failures than the general tests suggest, and judge by the test round, not by this note.

## Three ways to make a picture, safest first

| Way | How | Label risk | When |
|---|---|---|---|
| **1. Collage** | Higgsfield makes only the food: close-up textures with no product in them. The real product photo, cut out, is laid on top in an editor (Canva or similar). | None. The product is a real photo. | The launch set. It is also what Knock and Beddies do in the two posts Brian sent. |
| **2. Scene, then repair** | Higgsfield makes the whole scene with the product in it, from reference photos. The label is checked, and repaired if wrong. | Real. Every picture is checked letter by letter. | Hero pictures where the product sits in the food (on a plate, sunk in cream). |
| **3. Scene, then paste** | As 2, then the real label or the real product is pasted over the generated one in an editor. | None once pasted, but the light and reflections must match. | When way 2 gives a good scene and a wrong label twice. |

## Which tool and which model

Reported, from Higgsfield's [model guide](https://higgsfield.ai/enterprise-help-center/platform/ai-models) (Nov 1, 2026), its [Nano Banana page](https://higgsfield.ai/creator-hub/help-center/ai-models/how-do-i-use-nano-banana) and its [product photo guide](https://higgsfield.ai/blog/how-to-make-product-photos-with-ai) (Dec 23, 2026).

- **Use the plain Image tool**, not a Marketing Studio template. The templates add their own elements, and Higgsfield's guide says one template ignored details in the prompt. Food styling needs the whole prompt obeyed.
- **Do not use Soul** (Higgsfield's own model). It takes one reference as inspiration only and is built for people.
- **For way 1 (food textures, no product)** any of the Unlimited models will do, since there is no label to keep. That costs no credits in the Claude app or on the website.
- **For way 2**, Higgsfield's guide sends "your real product" to **Nano Banana Pro** with several reference photos. Its Nano Banana page says **Nano Banana 2.1** holds a product best across a series. The two pages disagree, so the test round compares them, with **GPT Image 2.6 Sunburst** as the third (Higgsfield describes it as the one for edits where products and text must stay close to the source).
- Higgsfield does not promise label accuracy anywhere. Its guide says small text and barcodes are the most likely to change, and to check every label at full size.

## Saving the fixed parts

| What | Is there a way? |
|---|---|
| The product, uploaded once | **Yes: Elements.** A product is saved with its reference photos under one name and called with @ in a prompt. Works on Nano Banana Pro and Seedream; the full list of models was not confirmed. |
| The look (colours, light) | Partly. Moodboards exist only on Soul, which is the wrong model. On Nano Banana, attach one style picture as a constant reference and say in the prompt that it is for colour and mood only. |
| The fixed words of the prompt | **No saved prompt presets were found in the Image tool.** Keep the fixed block in `prompts/prompt-rules.md` and paste it, or let Claude add it. |
| A whole workflow | Canvas can save one as a template. Canvas always spends credits. |
| A prompt rewriter | Some models have an Enhance switch. Whether it can be turned off on Nano Banana was not confirmed. Look for it in the panel and turn it off, so the prompt is used as written. |

## Fixing a small fault without starting again

Reported, from Higgsfield's [editing guide](https://higgsfield.ai/enterprise-help-center/platform/layers-image-editing) and [prompting guide](https://higgsfield.ai/enterprise-help-center/platform/prompting).

1. **Layers, Edit text.** It finds each line of text on the packaging, you retype the lines, and it redraws them. The most direct fix for a wrong printed word.
2. **Inpaint**, or a masked edit on FLUX 3.1 or Ideogram Precise Edit. Paint over the one faulty area, attach the real label photo, describe what belongs there. One area at a time.
3. **Paste the real label back** in an outside editor. The only way that is certain. Higgsfield's own guide recommends it for a local fix.
4. **Outpaint / Expand image** turns a feed picture into a story-shaped one without making it again.
5. **Upscale** last, with ByteDance Upscale or Topaz. Not Topaz Generative: it invents detail, which ruins a label.

Knock's raised "Knock," logo is not printed text, so Edit text may not find it. That is a guess until tried.

## Sizes

Reported. Meta's own pages would not load, so the Instagram figures are from [Reachlee](https://www.reachlee.co/guides/instagram-post-sizes/) (read Dec 3, 2026) and [Buffer](https://buffer.com/resources/instagram-image-size/).

- **Feed: 3:4, 1080 x 1440.** The profile grid is 3:4 now. Keep the product inside the middle 4:5 area, since ads and scheduling tools still crop to 4:5 (1080 x 1350).
- **Stories and reels: 9:16, 1080 x 1920.** Keep the top 14% and the bottom 35% clear of anything important.
- Set the shape and the size in Higgsfield's panel. The models do not work it out from the reference. Work at 2K: small text behaves differently at lower sizes.

## How to write the prompt

Reported, from Higgsfield's [prompting guide](https://higgsfield.ai/enterprise-help-center/platform/prompting), [Google's guide for Nano Banana](https://aistudio.google.com/docs/image-generation) and [ByteDance's guide for Seedream](https://docs.byteplus.com/docs/en/modelark/seedream-4-0-5-0-prompt-guide.md).

- Write sentences that describe a scene, not a list of keywords.
- Say three things every time: the surface or setting, the light, and what must stay unchanged. Higgsfield's own wording: "Keep the bottle and label exactly as in the product photo."
- Give every reference picture a job in words ("images 1 to 3 are the product; image 4 is for colour only"). A reference with no job is treated as noise.
- State the important details in words even when the reference shows them: the brand name in quotes, the cap colour, the material.
- Say what you want, not what you do not want. None of these models has a separate box for "leave out". Add a short "no ..." only for a fault that keeps coming back.
- Name the camera by its effect: about 85mm for a sharp product and a soft background, 50mm for a neutral view, macro for texture.
- Change one thing between tries.
- One product, stated as a number. Extra bottles are a common fault.

The fixed prompt block and the per-picture part are in `prompts/prompt-rules.md`.

## What outside tests found

Reported. The tests are small and run by companies that sell picture tools.

- [Masonry](https://masonry.so/blog/ai-packaging-product-photography) (Aug 2026, four models, no reference photo): every model invented label wording. It recommends laying a real product photo over a generated background.
- [PIAX](https://www.piax.org/hub/ai-product-photo-model-test-2026) (Oct 2026, three models, one try each): after a background change, two models kept the label's line breaks and one ran two lines into one. A "keep this" list in the prompt guaranteed nothing.
- [Photoroom](https://www.photoroom.com/blog/fidelity-gap-ai-product-photography) (July 2026): the best model passed its product-accuracy checks in 29% of tries.
- What fails most: small text, barcodes, line breaks, extra products, smoothed shapes, odd reflections on glass and liquid.
- No test was found of a real product pasted over an AI scene. That way 1 is safest rests on reasoning: the product is never redrawn.

## Instagram's rule on AI pictures

Reported, from [Meta's page on AI labels](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/), which carries a Dec 2, 2026 update.

- Instagram adds an "AI info" label when it detects the hidden marks that picture tools leave in a file, or when the person posting says so.
- **Since Dec 2, 2026, a realistic AI picture posted without the label can stop being recommended**, and in some cases so can the account. Switching the label on, or asking for a review, restores it.
- Google's models put a hidden mark in every picture, and Higgsfield says it may too. Assume Instagram can tell.
- **So: switch on the AI label when posting.** A new account needs to be recommended more than it needs to hide how a picture was made.
- For paid ads, the sources disagree on what must be declared. Check Meta's own page before the first ad.
- Kenya: no rule in force on AI-made advertising was found. A bill (the Artificial Intelligence Bill, 2026) was still before the Senate. This is not legal advice.

## Found by using it (Dec 30, 2026)

- The connector is added to Brian's Claude account and works from Claude Code. It reports the plan (Plus) and the balance.
- **Unlimited is not available from Claude Code.** Every picture made from this kind of chat costs credits. Use the Higgsfield website or the Claude chat app for free drafts on the Unlimited models.
- Quoted at 3:4: Seedream 4.5, 1 credit a picture (1728 x 2304). Nano Banana Pro at 2K, 2 credits.
- The connector quotes a price before anything is made; Claude should always ask for the quote first.
- 4:5 is offered on the Nano Banana models and GPT Image 2.6. Seedream 4.5 offers 3:4 but not 4:5.
- Saved products (Elements) are supported on Nano Banana Pro, 2, 2.1 and 3, GPT Image 2, 2.5 and 2.6, Seedream 4.5 and 5.5, and Kling Image 4.0.
- Nano Banana 2.1 takes a seed number, which should make a picture repeatable.

## Not confirmed

- The credit cost of the newest models.
- How many photos one Element can hold.
- Whether the Enhance switch exists on Nano Banana, and whether it can be turned off.
