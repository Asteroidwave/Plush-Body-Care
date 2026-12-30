# Prompt rules for Plush pictures

Written Dec 30, 2026 by Claude Code. First version: nothing here has been run in Higgsfield yet. The test round (`PLAN.md`, phase 4) will change it. When it does, change this file, so every chat writes prompts the same way.

Why each rule exists is in `prompts/higgsfield-notes.md` (how the tool behaves) and `research/visual-playbook.md` (what the pictures should look like).

## To write a new Plush prompt, in any chat

1. Read this file and the scent table in `README.md`.
2. Pick the way (below). If the product does not have to touch the food, use way 1.
3. Take the matching template, fill the brackets, change nothing else.
4. Give with the prompt: the model, the shape, the size, which reference photos to attach, and the checks.

## The three ways

| Way | What Higgsfield draws | Where the product comes from | Use it for |
|---|---|---|---|
| **1. Collage** | Only food: close-up panels, no product | Sandy's real photo, cut out and laid on top in an editor | Scent posts, teasers, most of the launch set. The label cannot go wrong |
| **2. Scene** | The whole picture, product included | Higgsfield redraws it from the reference photos | A hero picture where the product sits on or in the food |
| **3. Scene, then paste** | As way 2 | The real product or label is pasted over the drawn one | When way 2 gives a good scene and a wrong label twice |

## Before any prompt: the reference photos

Sandy photographs each real product once. These photos are also the cut-outs for way 1.

- Six photos a product: front straight on, three-quarter, side, back, the cap from above, the label close up.
- A plain white or pale wall and table, by a window, in daylight. No direct sun on the pack: it is mirror-like and will show a white streak.
- The product fills most of the frame. The label is in focus and square to the camera.
- Wipe fingerprints off first. Nothing else in the picture. Look at what is reflected in the silver before pressing the button: a phone and a hand show up in it.
- Write down, from the real pack, every word on the front, spelled and broken into lines exactly as printed, and measure its height in centimetres. Put both in the table below.
- In Higgsfield, save the six photos as one Element per product, named as in the table.

| Element name | Product | Height | Words on the front, line by line |
|---|---|---|---|
| `knock-toner-caramelt-300` | Melt in Body Toner, Caramelt, 300 ml | [measure] | Small, brown: "Melt in Body Toner" / "Caramelt". Raised: "Knock,". From Knock's site; confirm on the pack |
| `knock-toner-caramelt-100` | Melt in Body Toner Mini, Caramelt, 100 ml | [measure] | [read from the pack] |
| `knock-toner-seoulvanilla-300` | Melt in Body Toner, Seoul Vanilla, 300 ml | [measure] | Large, red: "MELT IN" / "BODY" / "TONER" / "Seoul Vanilla". Raised: "Knock,". From Knock's site; confirm on the pack |
| `knock-toner-seoulvanilla-100` | Melt in Body Toner Mini, Seoul Vanilla, 100 ml | [measure] | [read from the pack] |
| `knock-butter-caramelt-200` | Firming Body Butter, Caramelt, 200 ml | [measure] | Dark brown: "FIRMING BODY BUTTER" / "Caramelt" in script. From Knock's site; confirm on the pack |
| `knock-butter-seoulvanilla-200` | Firming Body Butter, Seoul Vanilla, 200 ml | [measure] | Red: "FIRMING BODY" / "BUTTER" / "Seoul Vanilla". From Knock's site; confirm on the pack |
| (add a row for each product as it is photographed) | | | |

Until the parcel lands, only the product Sandy has can be photographed. For the others, Knock's own plain product picture can be attached as the reference for a test. It is never posted and never used as the cut-out.

## Settings, every time

- **Tool:** the plain Image tool. Not a Marketing Studio template. Not Soul.
- **Model:** way 1, Seedream 4.5 (1 credit a picture). Way 2, Nano Banana 2.1 (2 credits at 2K), chosen by the test round.
- **Shape:** 3:4 for the feed. 9:16 for stories, made from the feed picture with Expand image where possible.
- **Size:** 2K.
- **How many:** 4 at a time.
- **Enhance / prompt rewriting:** off, if the switch is there.
- Change one thing between tries.

## Rules for the words

1. Write sentences that describe a real scene. No keyword lists.
2. Say what is wanted. No "no ..." list. Add one "no ..." only for a fault that has come back twice.
3. One product, stated as a number.
4. Name the food exactly, with how many pieces and what state: "three caramel cubes, one cut in half".
5. At most two foods and one prop. Everything in the frame is there because of the scent.
6. Keep food, drips and hands off the label. Say so: the label stays clean, dry and fully visible.
7. Never ask for writing. Prices, names and "coming soon" are added afterwards in an editor.
8. Give the light a direction, and say the shadows and the highlights on the pack agree with it.
9. Give the scale: the height of the pack in centimetres.
10. Name every part that must be there: the cap, the lid, the pump.

## The colour world for each scent

From `research/visual-playbook.md`. The background and surface in a scene take the scent's colour; the dish is white, cream or silver. If Sandy picks a different colour plan, change this table and the playbook together.

| Scent | Background and surface | Food colours |
|---|---|---|
| Caramelt | soft peach | caramel, toffee brown, cream |
| Seoul Vanilla | butter yellow | cream, white, pale yellow |
| Pistachio | mint | pistachio green, cream |
| Zesty | pale orange | orange, lemon yellow |
| Sea Salt | baby blue | white, sand |

For a plain coloured background write: "a plain [colour] surface that runs up into a plain [colour] background with no visible edge, like a paper studio backdrop".

## Results of the test round (Dec 30, 2026)

Run on the Caramelt 300 ml toner with Knock's plain front picture as the one reference. Details and links in `PROGRESS.md`.

- **Use Nano Banana 2.1 for way 2**, 3:4 at 2K, 2 credits a picture. It kept the small print and the raised "Knock," in 8 of 8 pictures, across four scenes, and obeyed the colour and the framing.
- GPT Image 2.6 drew the raised name most sharply but drifted on the background colour and made the bottle bigger than asked. Nano Banana Pro was weakest: one picture lost the comma, one made the bottle squat.
- The prompt that worked names the lettering in quotes, line by line, says it is raised with no ink, says where it sits ("across the lower third"), and gives the bottle's height. Keep those four things.
- "Take only the bottle from the reference, not its background" worked: no brown studio background leaked in.
- The bottle lying on food and standing in sauce both worked. Say which side the syrup or sauce is on and how high it reaches.
- Check the comma after "Knock" every time. It is small and sometimes reads as a full stop.
- **A 300 ml reference cannot be used for a mini.** The 100 ml toner is short and squat, a different shape.
- Not yet tested: Seoul Vanilla's large red lettering, the butter jar, the washes, hands, two products together.

## Lively scenes (Dec 30, 2026)

Brian asked for backgrounds with life and fun, and for as few credits as possible. Three pictures, one a product, all usable first time. Links in `PROGRESS.md`.

- Keep the product block exactly as it is. Change only the scene paragraph.
- Build the scene from five parts: a place in one phrase ("a cheerful ice cream parlour counter"); the surface with its colour; the food, counted; a patterned wall in two soft colours, "slightly out of focus"; a small scatter in the foreground.
- Add one wink and say exactly where it is ("a swirl of whipped cream and one red cherry on top of the jar's lid").
- When the reference shows two products, say which one to use by position and name what to leave out ("use only the short jar on the left; do not include the tall bottle, the squiggle or the badge").
- Seoul Vanilla's lines are "MELT IN" / "BODY" / "TONER" / "Seoul Vanilla" on the toner and "FIRMING BODY" / "BUTTER" / "Seoul Vanilla" on the butter, in red. Caramelt's butter is "FIRMING BODY" / "BUTTER" in small capitals over "Caramelt" in script, dark brown. Quote them line by line.
- **Credits:** quote first, one picture per idea, a second only for a fault. Full size (2K) costs 2 credits and half size 1.5, so stay at full size.

## An open jar, and a mood photo as a reference (Dec 30, 2026)

Brian sent two cosy mood photos (striped bed linen with a latte; knitwear with a cup of coffee) and asked for the Caramelt toner and the open Caramelt butter in that mood. Three pictures, two usable. Links and media ids in `PROGRESS.md`.

- **An open jar** gets its own block after the product block: "THE JAR IS OPEN. The lid is off. The jar is filled to just below its rim with dense, smooth body butter in a pale caramel-beige colour, with one soft swirl and a small peak on its surface. The caramel-brown ribbed lid lies upside down on the [surface] just to the right of the jar, its plain inside facing up." The lid upside down keeps the raised name on its top out of the picture. In the locks write "One jar and one lid only". The colour of the butter is a guess until it is compared with a real jar.
- **A mood photo is for colour and mood only.** Write: "Image 2 is for colour and mood only: take from it [the colours, the fabrics, the light]. Do not copy its arrangement, its [cup] or its [leaf]. This is a new photograph with its own arrangement." Then write the scene out in full. "Take the scene from image 2" returned the mood photo with the bottle added, which cannot be posted: it is someone else's picture.
- A mood photo's props may be swapped for the scent's foods. The leaf became caramel cubes and a cinnamon stick.
- **The comma, again.** A bottle lying on a steep diagonal lost it round the curve. Lay the bottle "almost upright in the frame and tilted only a little", and spell the name out: "the five letters K, n, o, c, k followed by a comma. The whole raised name, including the comma after the last k, sits on the front face of the bottle, inside its outline".
- To stop a product looking laid on top of fabric: "It rests heavily in the wool: the knit bulges up along both of its sides, a few wool fibres overlap its edges, and it casts a soft shadow to the lower right."
- Keep props off the product by saying what shows between them: "with wool showing between each of them and the bottle".
- Soft, dim daylight ("soft daylight from a window at the upper left, dim and moody") held the lettering as well as hard light.

## Two products in one picture (Dec 30, 2026)

The Caramelt toner and the open Caramelt butter together on knitwear, with coffee and a cinnamon roll. One picture, usable first time. Link in `PROGRESS.md`.

- Write one product block for each ("THE BOTTLE, UNCHANGED", "THE JAR, UNCHANGED"), each naming its own reference picture and quoting its own lettering.
- Locks: "Two products only: one bottle and one jar, with one lid. The only lettering in the picture is what is on the bottle and on the jar."
- **A standing jar cannot be shown from directly above**: its label is on its side. Use "seen from high above at a steep angle, about 55 degrees, not straight down, so that the lettering on the lying bottle, the label on the front of the jar and the butter inside the jar are all clearly visible".
- A scooped jar: "One scoop has been taken out of it: a clean, curved hollow, the width of two fingers, dips into the right side of the butter, with a soft ridge at its edge. The rest of the surface is smooth."
- One of our own earlier results can be attached to carry a look across pictures: "Image 4 is the look of this photograph: take from it [the jumper, the mug, the light]. The arrangement and the camera angle are new." Knock's picture stays as the source of truth for each label.
- A prop that might carry writing gets a lock too: "The saucer, the mug and the baking paper carry no words or marks."

## One layout across scents, and taking a thing out (Dec 30, 2026)

The Caramelt pair picture was turned into a Seoul Vanilla pair, and into a Caramelt toner alone. Both usable first time. Links in `PROGRESS.md`.

- **The same layout for another scent.** Attach the finished picture last and write: "Image 3 is the look and the layout of this photograph: take from it the camera angle, the soft daylight, the chunky knitwear, where each thing lies, the mug and the saucer. Do not include its bottle, its jar, its lid, its [foods], and none of its lettering. The products, the colours and the food are new, as described below." Then write every block in full for the new scent.
- **Swap each thing for the new scent's own.** Caramelt to Seoul Vanilla: rust-brown jumper to butter yellow, grey knit to cream, coffee to foamed vanilla milk, cinnamon roll to a cream-filled brioche bun, cinnamon stick to two vanilla pods, caramel cubes to pale vanilla fudge cubes, brown lid to pale butter-yellow lid, caramel-beige butter to pale ivory-yellow butter.
- **No pastries.** Brian, Dec 30, 2026, on the cinnamon roll with icing: "it looks too AI". It and the cream bun were edited out. Leave iced or cream-filled baked goods out of product scenes unless he asks; drinks, spices and small sweets were fine.
- **To take something out, edit the finished picture; do not make it again.** The finished picture is the only reference. "Edit this photograph. Remove [the thing] from [where]. Where it was, continue [the surface] naturally ... Keep everything else exactly as it is, unchanged:" followed by a list that names the product, its lettering line by line, and each prop. Same model, same shape and size, 2 credits.

## Lessons from test 1 (Dec 30, 2026)

Four food panels on Seedream 4.5; three usable. Details in `PROGRESS.md`.

- Say what the food is made of all the way through. "Cut in half to show the inside" produced an invented filling. "Solid caramel, the same colour all the way through, no coating and no filling" fixed it.
- Do not ask for a drip over an edge and a view from above in the same prompt. The model turns the camera to show the drip.
- "No dish edge" is not obeyed reliably. Write "right to every edge", and crop the corners anyway.
- Say where the calm part is: "the centre of the frame is calm and even", with any detail (salt flakes, a cut piece) sent to a named corner.
- From this chat every picture costs credits; Unlimited is not offered here.

## Template A. Way 1, a food panel (no product)

One prompt per panel. Three or four panels make one collage.

```
A close-up photograph of [the food, with its state and amount], filling the whole
frame edge to edge. [One sentence on the texture: glossy, whipped, crumbly, wet.]
The colours stay within [the scent's colour family]. Photographed from directly
above with a macro lens, everything in sharp focus, lit by hard light from the
upper left so the texture casts small crisp shadows. Real food, freshly made,
natural colour, fine surface detail. The frame holds only the food: no dish edge,
no hands, no packaging, no lettering.
```

The same template makes the food-only teaser pictures (playbook set-up 2): ask for one panel at 3:4 and post it as it is.

Leave the middle of the collage calm: the cut-out sits there. If a panel is busy in the centre, say "the most detailed part is toward the [top left] corner".

**Ready panels, from the foods Knock uses for each scent**

| Scent | Panel 1 | Panel 2 | Panel 3 | Colour family |
|---|---|---|---|---|
| Caramelt | plain soft caramel cubes, solid caramel all through, piled loosely, salt flakes in one corner (tested, works) | thick caramel sauce pooled between piped whipped cream (tested, works) | a stack of pancakes from the side with syrup dripping down (tested, works; from above was not obeyed) | caramel brown, rust, cream |
| Seoul Vanilla | vanilla ice cream scooped in rough curls, flecked with vanilla seeds | a block of pale butter with curls shaved off it | cold milk poured into milk, mid-splash | butter yellow, cream, white |
| Pistachio | pistachio ice cream with chopped pistachios pressed in | shelled pistachios, some halved, skins on | whipped pale green cream in swirls | soft green, cream |
| Zesty | orange peel in long curls with the white pith showing | lemon halves cut side up, wet | a ridged block of butter with a lemon wedge on it | orange, yellow, cream |
| Sea Salt | the white inside of a broken coconut, wet | coarse sea salt flakes scattered thickly | pale wet beach sand with ripples | blue-white, sand, pale blue |

## Template B. Way 2, a scene with the product

```
REFERENCES
@[element name] is the exact product. Its front photo is the source of truth for
the label. [Image N is for colour and mood only; take nothing else from it.]

THE PRODUCT, UNCHANGED
Show exactly one [what it is: silver can-shaped bottle with a brown cap / tin-look
jar with a rust-red lid], the same object as in the reference photos: the same
outline and proportions, the same cap shape and colour, the same mirror-like
silver finish. Keep the label exactly as in the front photo: the same words, the
same line breaks, the same position and size, sharp and fully readable. The raised
brand name near the base reads "Knock," and the printed lines read "[exact words,
line by line]". The label faces the camera. It is clean and dry, and nothing
crosses or covers it. The [bottle / jar] is about [N] cm tall.

THE SCENE
[One paragraph. The surface. The plate or tray. The food: what, how many, what
state, and where each piece is in relation to the product. Any drip or crumb, and
where it stops.] The food is real and at true size beside the product. The product
[stands upright on / lies on / is pressed a little way into] [what], with a soft
shadow where it touches.

THE FRAME
Seen from [directly above / the front at table height / three-quarters above]. The
product is [in the centre / on the left third] and fills about [50]% of the height
of the frame. [The top quarter is left plain for words to be added later.]

THE LIGHT
Hard light from the [upper left], like direct sun through a window. Crisp shadows
fall to the [lower right]. The highlights on the silver are on the [left] side and
agree with the shadows of the food.

THE CAMERA
A photograph on a full-frame camera with a [50mm] lens at f/8. The product and the
food nearest it are in sharp focus. Natural colour, real surface texture.

LOCKS
One product only. The only lettering in the picture is what is printed on the
product.
```

## The test round: five prompts

The aim is to learn which way and which model hold Knock's pack, before the launch set is written. Use the product Sandy has; the examples below assume the Caramelt toner. Run each on Nano Banana Pro, Nano Banana 2.1 and GPT Image 2.6 Sunburst, four pictures each, and count how many of the four pass all eight checks.

1. **Way 1.** The three Caramelt panels from the table, on Seedream 4.5. Then lay the cut-out on top in Canva. This is the baseline the others must beat.
2. **Way 2, one food and one product on colour** (playbook set-up 3). The toner standing upright on a plain soft peach surface that runs up into a soft peach background, three caramel cubes to its right, one cut in half, a small pool of caramel sauce in front of the cubes that stops short of the bottle. From the front at table height.
3. **Way 2, on the food.** The toner lying on its back across a stack of three pancakes on a white plate, label up, syrup running down the far side of the stack away from the label. Soft peach surface. From directly above.
4. **Way 2, served** (playbook set-up 4). The toner lying in the centre of a white plate, label up, with a knife and fork set either side of the plate on a soft peach surface, a cup of black coffee at the top right. From directly above. No hands.
5. **Way 2, the hard one.** The toner standing in a shallow pool of caramel sauce on a white plate on a soft peach surface, the sauce reaching a centimetre up the base and no higher, well below the raised brand name. From three-quarters above.

Record for each: the model, how many of four passed, and which check failed. Put the table in `PROGRESS.md`.

## The eight checks

Compare every picture with the real product at full size before it is posted.

1. Every word on the label is spelled as on the real pack, with the same line breaks.
2. The shape, cap, colour and finish match.
3. The size of the product against the food is believable.
4. Shadows and reflections fall the way the light does. The silver reflects the scene it is in, not a studio or a phone.
5. The food looks like food: no melted shapes, no extra seeds, no odd cutlery.
6. No stray writing anywhere.
7. Hands, if any, are right.
8. It shows nothing the product does not do.

For way 1, checks 1 and 2 pass by themselves. Check 4 becomes: does the cut-out look laid on top on purpose (a clean edge or a white sticker border), and not like a failed attempt at a real scene?

## When a picture fails

| What is wrong | What to do |
|---|---|
| A word on the label | Layers, Edit text, and retype the line. If that fails, way 3: paste the real label |
| The raised "Knock," is wrong | Way 3. It is not printed text, so a text tool may not find it |
| Two products, or an extra cap | Make it again. Add "exactly one" at the start of the product block |
| The food covers the label | Move the food in the scene paragraph. Say which side of the product it is on |
| The product is the wrong size | Give the height again and the size of one food item ("each caramel cube is 2 cm") |
| The silver shows a studio or a window that is not there | Say what surrounds the product, so the reflection has something to show |
| It looks drawn, not photographed | Check that Enhance is off. Remove adjectives like "beautiful" and "stunning"; keep the camera and light lines |
| Everything is right except the shape of the picture | Expand image to the new shape. Do not make it again |

## When posting

- Switch on Instagram's AI label for any picture Higgsfield drew, way 1 collages included.
- Put at least one plain real photo of the real product in every carousel.
