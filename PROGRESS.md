# Plush Body Care: progress

Newest first. Add an entry each time you stop: the date, **whose session it was**, what was done, what was checked and how, and what was not checked. The plan is `PLAN.md`. The facts and open questions are in `README.md`. The rules for this log are in `CLAUDE.md`.

Every entry's heading carries a tag for the person the work was done with: `## 2026-12-31 [Sandra] the title` or `## 2026-12-31 [Brian] the title`. Every entry up to Dec 30, 2026 was Brian's.

## Who was here last

Update your own line each time you stop. Read the other person's line, and their entries since your last one, when you start.

- **[Brian]** Dec 30, 2026. The quarter plan, January and February in full, the stock tracker, the planning website with its calendar, this repository, a push that updates the site by itself, and `CLAUDE.md` with the shared routine. In another chat the same day: the Higgsfield tests on the toners and body butters.
- **[Sandra]** No session yet.

## Left for the other person

Asks and warnings from one person's session to the other's. Add a line with the date and your tag; the other person's Claude reads it at the start, acts or answers, and strikes it through when done.

- Dec 30, 2026 **[Brian] to Sandra:** the eleven open questions in `business/quarter-1-2027.md` (*Questions for Sandy and Brian*) are yours to answer: prices, delivery, pay on delivery, the till, your hours, the Sandstones link. Write each answer beside its question with the date.
- Dec 30, 2026 **[Brian] to Sandra:** after your first push, check that the website updated (`CLAUDE.md` says how). Vercel may refuse to build a commit from someone outside its team. If it does, write that here and Brian will sort it out.

## Where things stand

- **Now:** the research is written and the first Higgsfield test is done. The work waits on Sandy's reference photos and choices (next line), and on Pinterest.
- **Next:** test the Seoul Vanilla packs the same way, then write the shot list (`PLAN.md`, 3.3). Sandy has the body butter (200 ml) and the mini toners (100 ml) in hand, not the 300 ml sizes; her photos of those two are still wanted, because the mini is a different shape from the 300 ml toner and no plain single picture of it was found online.
- **Pinterest is put off to Dec 31 or later.** Brian's sign-in was blocked on Dec 30. He said it was his own accident. The research pass typed nothing into the login form, but it loaded 11 Pinterest pages in the tab he was signing in on, and may have added to the block. Next time Brian signs in first in his own tab, then the searches run. When it works again, the searches to run are: "skincare food aesthetic product photography", "body care product photography dessert", "body butter product photography food", "bubbly playful skincare branding", "fun skincare brand identity packaging", "k-beauty instagram feed aesthetic", "dessert themed beauty campaign". Add what they show to the study (`PLAN.md`, step 1.9).
- **Higgsfield:** connected and tested (entries below). Food panels work on Seedream 4.5; the product in a scene keeps its lettering on Nano Banana 2.1, for the 300 ml toners and both body butters. An open jar, a cosy scene from a mood photo, and the toner and butter together in one picture also work (entries below). 920.5 credits left on Dec 30. **Spend as few credits as possible: they must last the month.** Not yet tested: the minis, the boxed sets, the washes.
- **Still open with Brian and Sandy:** `PLAN.md`, step 0.1.
- **Selling (Track C):** the plan for January to April 2027 is written in `business/`; start at `business/quarter-1-2027.md`. Next there: Sandy and Brian answer its eleven questions; the set-up week runs Dec 31 to Jan 7; prices are fixed when the parcel clears about Jan 15; `business/february-2027.md` is written by about Jan 25. **The biggest open risk is customs on the first parcel** (`business/stock-and-money.md`).
- **GitHub:** this folder is its own private repository, https://github.com/Asteroidwave/Plush-Body-Care. **A push to `main` now updates the website by itself.** Commit and push when a piece of work is finished (`README.md`, *Git and GitHub*).
- **The planning website is live:** https://plush-planning.vercel.app, locked with the passphrase in `site/.passphrase`. It updates when `main` is pushed to GitHub.
- **Tracker and February:** `business/plush-tracker.xlsx` and `business/february-2027.md` are written (entry below). The tracker has not been opened in Excel or Google Sheets yet. February is written on assumptions and is revised on Jan 31.

## 2026-12-30 [Brian] rules for both Claudes, and tags for who did what

**Asked for:** Sandra is now a collaborator on the repository and will use her own Claude. Brian asked for a `CLAUDE.md` so her Claude loads the project's rules, for her Claude to update and document as his does, so each can see what the other did, and for tags saying whether Sandra or Brian did a piece of work.

**Done**

- `CLAUDE.md` at the top of the repository. It tells any Claude: find out whose session it is (from the git and GitHub names, or ask), pull, read the notes, **report what the other person did since last time**, log every stop in this file with a `[Sandra]` or `[Brian]` tag, commit, push, and check the site rebuilt. It also carries the Higgsfield credit rules, the passphrase rule and the rules that do not bend.
- This file: every entry so far is tagged `[Brian]` (16 of them). Two new blocks at the top: *Who was here last*, one line a person, and *Left for the other person*, for asks and warnings between the two.
- `npm run try` in `site/`: a trial build and check that needs no passphrase, so Sandra's Claude can test a change before pushing. `npm run build` no longer invents a passphrase on a machine that has none; it stops and says to use `npm run try`.
- `README.md` and `site/README.md` point at the new file and the new command.

**Checked, and how**

- GitHub lists `sandramwende` with write access and no invitation waiting.
- `npm run try` was run on this Mac and on a fresh copy of the repository with no passphrase file: 21 pages, no problems, and no passphrase file was created. On that copy `npm run build` stopped with the message.
- The real build and check passed on this Mac afterwards.

**Not checked**

- Sandra's Claude has not run yet. Whether it follows `CLAUDE.md` as written will show in her first session.
- Whether Vercel builds a push from Sandra. Vercel may only build commits from members of its team; that was not confirmed. It is noted under *Left for the other person*.
- Another of Brian's chats was still adding Higgsfield entries tonight in the old heading style. Any it adds after this need the `[Brian]` tag.

## 2026-12-30 [Brian] the pastry taken out of both pictures

The same chat as the three entries below.

**Asked for:** Brian said the cinnamon roll looks too AI: remove it from both pictures. Read as the last two pictures made, the Caramelt toner alone and the Seoul Vanilla pair (whose pastry was a cream bun).

**Done.** Two edits on Nano Banana 2.1, 3:4 at 2K, quoted first. 4 credits. Balance 920.5. Both usable first time. **These two are the current versions.**

| Picture | Change | Picture | Result |
|---|---|---|---|
| Melt in Body Toner, Caramelt, 300 ml, alone | The cinnamon roll and its baking paper removed; the cinnamon stick left on the jumper | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_175334_c8acabcb-4217-4c21-a48e-ffeee9516534.png) | **Usable.** Lettering unchanged and correct, read at full size |
| Seoul Vanilla toner and open butter | The cream bun and its baking paper removed; the two vanilla pods left on the jumper | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_175345_46d79e57-cf8d-4809-9f29-79fee9b6a950.png) | **Usable.** Lettering on the bottle and the jar unchanged and correct, read at full size |

**Learned** (also in `prompts/prompt-rules.md`)

- **Brian finds a generated pastry "too AI".** Leave iced or cream-filled baked goods out of product scenes unless he asks. The drink, the spices and the small sweets (caramel or fudge cubes) were not objected to.
- An edit of an edit held: the Caramelt picture has now been through two removals and its lettering still reads correctly.

**Checked, and how**

- Both were downloaded, looked at whole, and cropped at full size over every line of lettering.

**Not checked**

- The notes under the entry below still apply: the darker red on the vanilla jar, the comma at the edge of the bottle, the estimated butter colours and sizes. Not looked at on a phone.
- The Caramelt pair with the butter and the roll, and the two versions with the pastry, are still in the Higgsfield library. Nothing was deleted.

## 2026-12-30 [Brian] the Seoul Vanilla pair, and the Caramelt toner alone

The same chat as the two entries below.

**Asked for:** the same cosy picture for Seoul Vanilla, and the butter taken out of the Caramelt one. The message could be read two ways, so Brian was asked; he chose: a Seoul Vanilla toner and open butter together, plus the Caramelt picture made again without the butter.

**Done.** Two pictures on Nano Banana 2.1, 3:4 at 2K, quoted first. 4 credits. Balance 924.5. Both usable first time.

| Products | Scene | How it was made | Picture | Result |
|---|---|---|---|---|
| Melt in Body Toner, Seoul Vanilla, 300 ml, and Firming Body Butter, Seoul Vanilla, 200 ml, open and scooped | The Caramelt layout in butter yellow and cream: the bottle lying on a butter-yellow jumper, the open jar to its right with its yellow lid upside down in front, a mug of foamed vanilla milk on the silver saucer, a cream-filled brioche bun on baking paper with two vanilla pods, three cubes of pale vanilla fudge round the bottle | A new picture. References: Knock's picture of the two Seoul Vanilla products, Knock's front picture of the jar on a smear of butter, and the Caramelt pair below for the layout and look | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_174113_cc3e6a0f-67b5-427c-bdd6-e1ad88b4da2a.png) | **Usable.** "MELT IN / BODY / TONER / Seoul Vanilla", the raised "Knock," and "FIRMING BODY / BUTTER / Seoul Vanilla" all correct, read at full size. No Caramelt lettering or food came across from the layout picture |
| Melt in Body Toner, Caramelt, 300 ml, alone | The Caramelt pair below with the jar and lid gone, the jumper continued where they were, and a fourth caramel cube there | An edit of the pair picture, which was the only reference | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_174129_f86d1a52-39a2-4266-8ae5-c6699dfa5c6b.png) | **Usable.** The bottle, its lettering, the roll, the mug and the saucer are unchanged to the eye. "Melt in Body Toner / Caramelt" and the raised "Knock," correct, read at full size |

**Learned** (also in `prompts/prompt-rules.md`)

- **A finished picture can be the layout for another scent.** Attach it as "the look and the layout", list what not to take from it (its bottle, jar, lid, foods and lettering), then describe the new products, colours and foods in full. Nothing leaked.
- **Taking a thing out is an edit, not a new picture.** With the finished picture as the only reference, "Remove ... Keep everything else exactly as it is", and the lettering named in the keep list, the rest came back unchanged.
- The Seoul Vanilla translation of the Caramelt set: butter-yellow jumper for rust brown, vanilla milk for coffee, a cream bun for the cinnamon roll, vanilla pods for the cinnamon stick, vanilla fudge for caramel cubes.

**Checked, and how**

- Both were downloaded, looked at whole, then cropped at full size over every line of lettering and read against Knock's reference pictures.

**Not checked**

- On the Seoul Vanilla jar the red of the label is a little darker than the red on the bottle, and darker than in Knock's picture. Compare with the real jar.
- In both pictures the comma after "Knock" sits at the very edge of the bottle, and there are faint unreadable scuff-like marks on the underside rim of the bottle's base. Neither shows at the size of a post; look on a phone.
- The butter colours, and the size of the jar beside the bottle, are still estimates.

## 2026-12-30 [Brian] the Caramelt toner and butter together

The same chat as the entry below.

**Asked for:** the knitwear toner picture again with changes: the cup on a vintage silver plate or saucer, a creamy cinnamon roll beside it with the cinnamon stick beside the roll, the caramel cubes moved to lie at random beside the toner, and perhaps the Caramelt butter beside the toner, open and showing it has been scooped.

**Done.** One picture on Nano Banana 2.1, 3:4 at 2K, quoted first. 2 credits. Balance 928.5. Usable first time.

| Products | Scene | References | Picture | Result |
|---|---|---|---|---|
| Melt in Body Toner, Caramelt, 300 ml, and Firming Body Butter, Caramelt, 200 ml, open and scooped | The bottle lying on the rust-brown jumper, the open jar to its right with a scoop taken out and its lid upside down in front, a mug of coffee on a tarnished silver saucer with a scalloped rim, a cinnamon roll with cream-cheese icing on baking paper with a cinnamon stick beside it, three caramel cubes round the bottle. From high above at a steep angle | Knock's toner front, Knock's butter-and-toner picture (jar only), and two of today's own results: the open jar, and the knitwear toner for the look | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_172207_0040b615-2acb-44a0-94b4-8caa078f4652.png) | **Usable.** "Melt in Body Toner / Caramelt", the raised "Knock," and "FIRMING BODY / BUTTER / Caramelt" all correct, read at full size. No extra product, no stray lettering |

**Learned** (also in `prompts/prompt-rules.md`)

- **Two products in one picture work**: one block per product, each with its own reference, and "Two products only: one bottle and one jar, with one lid" in the locks.
- A jar's label is on its side, so a standing jar cannot be shown from directly above. "From high above at a steep angle, about 55 degrees, not straight down" shows the lying bottle's lettering, the jar's label and the inside of the jar at once.
- An earlier result of our own can be a reference for the look ("the arrangement and the camera angle are new"). The new picture kept the jumper, the mug and the light.
- A scoop is asked for as "a clean, curved hollow, the width of two fingers, dips into the right side of the butter". It came out small but clear.

**Checked, and how**

- The picture was downloaded, looked at whole, then cropped at full size over the bottle's print, the raised name and the jar's label, and read against Knock's reference pictures.

**Not checked**

- The comma after "Knock" is there but sits right at the edge of the bottle, where the curve turns away. Look at it on a phone before posting.
- The size of the jar beside the bottle, and the colour of the butter, are still estimates. Compare with the real packs.
- Seven things in one frame is more than the "two foods and one prop" rule allows; Brian asked for it. Whether it reads on a phone was not checked.

## 2026-12-30 [Brian] two cosy Caramelt pictures from Brian's mood photos

**Asked for:** one picture for the Caramelt toner and one for the Caramelt body butter, the butter open, using the product pictures and two mood photos Brian sent: a latte in a mug on red-and-white striped bed linen, and a cup of coffee on brown and grey knitwear with a dry leaf, seen from above.

**Done.** Three pictures on Nano Banana 2.1, 3:4 at 2K (1792 x 2400), 2 credits each, quoted first. 6 credits. Balance 930.5.

| Product | Scene | References | Picture | Result |
|---|---|---|---|---|
| Firming Body Butter, Caramelt, 200 ml, open | The open jar in a hollow of rumpled red-and-white striped linen, its lid upside down beside it, a cream cup of cinnamon latte behind, one cinnamon stick. Three-quarters above, soft dim daylight | Knock's butter-and-toner picture (jar only) and the striped-linen photo | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_170720_e2c16bbf-c2d7-4c1b-ba3b-e0e2e95d7ad3.png) | **Usable.** "FIRMING BODY / BUTTER / Caramelt" correct, read at full size. The butter inside is a pale caramel-beige swirl |
| Melt in Body Toner, Caramelt, 300 ml, first try | The bottle lying on the knits beside the cup and leaf, from above | Knock's front picture and the knit-and-coffee photo | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_170755_8a904e71-68fa-497b-9c73-ef49ddec3ab6.png) | **Not to be used.** The comma after "Knock" is lost round the curve. The bottle looks laid on top and overlaps the saucer. The scene is a near copy of the mood photo, which is someone else's picture |
| The same, second try | The bottle lying almost upright on a rust-brown jumper, a cream mug of coffee with cocoa at the top right, three caramel cubes and a cinnamon stick at the lower right, a grey cable-knit at the edge. From above | The same two, the mood photo for colour only | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_171057_e138b6a5-8543-4441-9b53-5bd139059766.png) | **Usable.** "Melt in Body Toner / Caramelt" and the raised "Knock," with its comma correct, read at full size. The bottle sits in the wool with a real shadow |

The two mood photos are in the Higgsfield library as `4cb4238f-e8d0-4871-a253-735e50c7e99b` (striped linen) and `3d156d31-72e8-49b7-992f-9f0e1446253e` (knits and coffee). They are other people's photos: for colour and mood only, never posted.

**Learned** (also in `prompts/prompt-rules.md`)

- An open jar works first time. The prompt had its own short block: the lid is off, what the butter looks like, and where the lid lies.
- "Take the scene from image 2" copies the mood photo almost object for object. "Image 2 is for colour and mood only; do not copy its arrangement", followed by a scene written out in full, gives a new picture in the same mood.
- The comma was lost when the bottle lay on a steep diagonal. It held when the bottle lay almost upright and the prompt spelled the name out: five letters followed by a comma, all inside the bottle's outline.
- Soft, dim daylight held the lettering as well as hard light did.

**Checked, and how**

- Each picture was downloaded and looked at whole, then cropped over the lettering at full size and read against Knock's reference pictures.

**Not checked**

- **The colour and texture of the butter inside the jar are a guess** from Knock's own pictures (a whipped beige). Sandy has a body butter in hand: compare before posting. The same goes for the inside of the lid, which came out as a smooth cream-coloured disc.
- The sizes given in the prompts (jar about 6 cm tall and 9 cm wide, bottle about 16 cm tall) were estimated, not measured.
- Nothing was compared with a real jar or bottle, or looked at on a phone.
- The first-try toner picture is still in the Higgsfield library. It was not deleted.

## 2026-12-30 [Brian] a push now updates the website

The same chat as the entries below.

**Asked for:** Claude offered to connect Vercel to the new repository so that a push updates the website; Brian said yes.

**Done**

- The builder takes the passphrase from a secret, `PLUSH_PASSPHRASE`, when it runs at Vercel, and refuses to build there without it. On this Mac it still reads `site/.passphrase`.
- The passphrase was stored in the Vercel project as a sensitive value for production and preview, piped from the file. It was not shown, and Vercel does not give it back.
- `site/vercel.json` now holds the build command (`npm run build && npm run check`), the output folder and the no-index header. The project's root directory is `site`.
- The Vercel link moved to `.vercel/` at the top of the Plush folder (ignored by git). `.vercelignore` lists what must never be uploaded, the passphrase file first.
- The project is connected to `Asteroidwave/Plush-Body-Care`, production branch `main`.
- `site/README.md` is rewritten around the new routine: push, and the site updates.

**Checked, and how**

- A trial build at Vercel, as a preview, before connecting anything: the log shows 21 pages built and the check passing; the upload held no passphrase file and no `node_modules`; the page it built opens with the passphrase on this Mac and uses the same salt, so devices that remember the passphrase keep working.
- After connecting, the commit `c9a3c15` was pushed and Vercel built it to production by itself; it was ready within about six seconds of the first look.
- The live site afterwards: pages return; `/vercel.json`, `/build.mjs` and `/.passphrase` return the not-found page; the no-index header is set; three pages open with the passphrase and show no plan words outside the lock.
- The project's Git link reads `Asteroidwave/Plush-Body-Care`, not the Sandstones repository.

**Not checked**

- A push to a branch other than `main` (it should make a preview that needs a Vercel sign-in).
- A build that fails the check, to see the live site left alone. Vercel does not publish a failed build; this was not tried.
- Changing the passphrase by the new two-step routine.

**Changed for the worse, knowingly**

- Until tonight only this Mac held the passphrase, and Vercel received pages already locked. Now Vercel holds it as a secret. Brian was told this before he said yes.

## 2026-12-30 [Brian] Plush gets its own GitHub repository

The same chat as the entries below.

**Asked for:** the Plush work as its own repository on Brian's GitHub, with only what is in the Plush folder, named Plush Body Care, private, and kept updated regularly.

**Done**

- `git init` in this folder, branch `main`. First commit: 32 files (the notes, `business/`, `research/`, `prompts/`, the site's source, the tracker).
- Created https://github.com/Asteroidwave/Plush-Body-Care as a private repository and pushed. GitHub turned the spaces in the name into hyphens.
- Added `Plush Body Care/` to the Sandstones repository's `.gitignore`, and a line in the Sandstones `CLAUDE.md`, so Sandstones never commits this folder.
- `README.md` has a new section, *Git and GitHub*, with the routine.

**Checked, and how**

- Before the first commit: searched the folder for keys, tokens, passwords and phone numbers (none found), and listed every staged file.
- GitHub reports the repository as private, with 32 files, and its `main` matches the local commit. The passphrase, the built pages, `node_modules` and the Vercel link are not in it.
- The Vercel project still has no Git repository connected.

**Not checked**

- "Update it regularly" was read as: commit and push when a piece of Plush work is finished. Brian has not confirmed that reading.
- Another chat was editing `PROGRESS.md` and `prompts/` this evening. The first commit took the files as they stood; anything that chat writes later needs its own commit.

## 2026-12-30 [Brian] the calendar page

The same chat as the entries below.

**Asked for:** a real calendar on the website that covers the whole page, with a paper calendar's page turning when moving between months.

**Done**

- `/calendar/` on the site: a wall calendar, one sheet a month from December 2026 to May 2027, with rings across the top, the month in its colour and menu name, a Monday-to-Sunday grid that fills the screen, each date's note in its cell, paydays in yellow and today ringed. Going forward, the sheet lifts up and over the rings; going back, the earlier sheet swings down. Month tabs, arrows, a Today button, the left and right arrow keys, and a sideways swipe all turn the page. "Fill the screen" hides the menu on a laptop.
- On a phone the cells show coloured dots, and the month's dates are listed underneath; tapping a day jumps to its line.
- 56 dates, twelve more than before (the set-up week, the first taste list, pre-orders, school closing days and others). The home page keeps its "next up" cards and now links to the calendar in place of the long list.
- Live at https://plush-planning.vercel.app/calendar/.

**Checked, and how**

- In the browser pane on a throwaway copy: January, February and March sheets drawn correctly against the 2027 weekdays; the turn caught part-way in both directions with the animation paused; arrow keys turn the page; no sheet is left behind after a turn; phone width shows dots and the list; a tap on a day highlights its line; no console errors.
- `npm run check` passed on the real build (21 pages; every date's link lands). The live page was fetched and opens with the passphrase on file.

**Not checked**

- The turn at full speed, by eye, on a real phone or laptop. It was seen paused, not in motion.
- A device set to "reduce motion" gets no turn, by design; that path was not tried.

## 2026-12-30 [Brian] the planning website

The same chat as the two entries below.

**Asked for:** a small website holding all of the plan, hosted on Brian's Vercel.

**Decided by Brian in the chat (Dec 30, 2026)**

- Locked with a shared passphrase, not open to anyone with the link.
- Hosted in the Vercel team "Ritho's projects", "for now".

**Done**

- `site/`: a build script that turns the markdown files into 20 pages (home, the quarter, January, February, stock and money, what to sell next, the tracker, three pages on pictures, eight research pages, the business, the work plan), with a menu, search, an "on this page" list, a home page that counts down to the next dates, and a download of the tracker.
- Every page, the search index and the tracker file are encrypted with the passphrase before upload (AES-256, key from the passphrase by PBKDF2). The passphrase is five random words in `site/.passphrase`. It is not in git and was not shown in the chat.
- Deployed to the Vercel project `plush-planning`: https://plush-planning.vercel.app. Search engines are told to stay out.
- `site/README.md` says how to update, preview and change the passphrase. A preview entry is in `.claude/launch.json` in this folder.

**Went wrong, and put right**

- `vercel link` tied the new Vercel project to the Sandstones GitHub repository (Asteroidwave/sandstones-jewelry) by itself, with `main` as the production branch. Left like that, the next push to `main` would have published the repository's files at the site's address. It was disconnected about a minute later, before any deployment; the project now has no Git repository. `site/README.md` warns against running `vercel link` there again.
- The link step also wrote a `.env.local` holding a Vercel token into `site/`. It was deleted.

**Checked, and how**

- `npm run check` on the build: all 20 pages unlock by the same steps a browser takes, every link and heading link resolves, the tracker comes back byte for byte, and no plan word is readable outside the lock.
- In the browser pane, on a throwaway copy locked with a test phrase (the real passphrase was not typed anywhere): a wrong phrase is refused, the right one opens, the pages stay open from page to page, search finds "hand cream" in 36 places, the menu opens and closes at phone width, tables scroll sideways on a phone, no console errors.
- The live address, by fetching it: pages return, an unknown address returns the not-found page, the no-index header is set, nothing from the plan is readable in the page source, and three live pages decrypt with the passphrase on file.

**Not checked**

- The live site has not been opened and unlocked in a real browser or on a phone. That needs the passphrase typed by Brian or Sandy.
- The tracker download button was not clicked; the file behind it was checked by the build check.
- The Vercel command-line tool on this Mac is now signed in to the account that owns "Ritho's projects" (Brian signed in during the chat).

## 2026-12-30 [Brian] the tracker, and February in full

The same chat as the quarter plan below.

**Asked for:** both of the next steps offered: the tracker first, then February in the same depth as January.

**Done**

- `business/plush-tracker.xlsx`. Ten sheets: Start here, Orders, Products, Weeks, Money, Spending, Stock orders, Decision dates, Settings, Lists. Parcel 1 is in it: 78 things, 9 set aside, 69 to sell, the working prices, 14 pieces held back for Valentine's. Yellow cells are typed in; the rest are formulas. It works out what is left, the pace, weeks of cover, sell-through and an action (Reorder, Bundle it, Sold out) for each product; sales and orders by week against the one-a-day target; the three pots; profit by month; where buyers came from; when a stock order is due and the last day to claim a customs refund; and a verdict on each decision date.
- `business/february-2027.md`: Valentine's from the first parcel (the menu, the wrap, the delivery days, the advert aimed at men), Ramadan, the quiet stretch (reviews, reminders, pre-orders, the letter to Knock's owner), order 2 landing, payday on Feb 26, and what changes if January was slow or strong.
- Pointers added in `README.md`, `PLAN.md` (S.6, S.8, S.9), `business/january-2027.md`, `business/stock-and-money.md`, `business/quarter-1-2027.md`.

**Checked, and how**

- The tracker's formulas were calculated with a Python formula library on a test copy holding ten made-up sales, three spending rows and a count date of Jan 31, 2027, and compared with sums done by hand: stock left, pace, cover, actions, weekly sales and orders, the pots, monthly profit, sources, due dates and decision-date verdicts all matched. No formula returned an error, on the test copy or on the empty one.
- That check found two faults, both fixed before the file was written: the action formula divided by zero for a product with no sales, and the order counter could confuse order numbers such as 001 and 1.
- February's dates were checked against `research/kenya-calendar-and-channels.md`. Its sums (bundle prices, advert money after VAT) were done by hand.

**Not checked**

- **The tracker has not been opened in Excel or Google Sheets.** LibreOffice is not on this Mac, and Excel could not be reached from the chat. The file holds formulas with no stored results, so cells fill in when it is first opened. The drop-down menus, the colours on the Action column and the date formats have not been seen in either program.
- February rests on January going "as expected". Nothing in it is a forecast.
- The office delivery on Fri Feb 12, the cost of the wrap, and how long a 100 ml bottle lasts are assumptions, listed at the end of the February file.
- The scripts that built and tested the tracker are in a temporary folder, not in the project. To change the tracker's structure later, edit the file itself.

## 2026-12-30 [Brian] the quarter plan, January to April 2027

A separate chat from the Higgsfield one below; the two ran on the same evening.

**Asked for:** a plan for the first four months: the seasons and a theme for each, what and how to sell on Instagram, TikTok and Facebook in Kenya, when to discount, the niche and the look, packaging, what to sell after Knock and where to buy it, and a system for reordering (how much, when, air or sea) tied to the marketing calendar. January first, in depth. Research where unsure, and ask questions.

**Answered in the chat (Dec 30, 2026)**

- The parcel lands in Nairobi about Jan 15.
- About US$500 on top of Knock sales for the second order.
- Videos are hands and voice, or products only. No face.
- Marketing can spend KSh 5,000 to 10,000 a month to begin with; not final.

These are in `README.md`.

**Done**

- Five research files, each written by a research pass and marked for what was read on a page and what was only a search summary: `research/kenya-calendar-and-channels.md`, `research/how-brands-plan.md`, `research/sourcing-and-shipping.md`, `research/brands-pipeline.md`, `research/kenya-sellers-bestsellers.md`.
- Four plan files in `business/`: `quarter-1-2027.md` (the quarter), `january-2027.md` (day by day), `stock-and-money.md` (cost, customs, reorder rules, decision dates, air or sea), `next-brands.md` (what to add, a worked basket, suppliers).
- `README.md` (the answers, the file table) and `PLAN.md` (Track C, C.2) updated.

**Found, in short**

- Margin on the first parcel is about 30% at working prices near YesStyle's own. A 10% discount gives away a third of the profit on a toner. So the plan uses free delivery over a set amount, bundles, gifts and a stamp card, at the four paydays only.
- If customs charges the first parcel in full it is about 61% of the value, about KSh 135,000. The order was over YesStyle's US$1,000 limit for refunding customs. Later orders stay under it.
- Paydays are Jan 29, Feb 26, Mar 31 and Apr 30. Valentine's is a Sunday inside Ramadan. Easter 2027 is in March. Women's Day and Eid are a day or two apart.
- TikTok reaches about five times as many Kenyans as Instagram. TikTok Shop is not open in Kenya; every sale closes on WhatsApp or in DMs.
- Vanilla, then caramel, are the scents that sell out at the Kenyan shops looked at. No shop was seen with a Korean body care range. Neither rival shows a price for Knock.
- YesStyle's wholesale sister site does not list Knock. The first step after Knock is more of Knock's own range, then hetras.

**Checked, and how**

- Claude in the main chat read three of the five research files in large part (calendar, sourcing, how brands plan) and the key tables of the other two, and wrote the plan files from them. The sums in the plan files were run in a script from the order in `README.md`.
- The Instagram pass used the browser pane, signed in as Brian, read-only. It reported: nothing was liked, followed or sent.

**Not checked**

- Claude did not re-open the web pages the research passes cite.
- What customs will charge; the forwarders' answer on the Nov 5, 2026 KRA rule; any wholesale price.
- Every selling price is a working figure. The "one sale a day" pace is an assumption.
- The Instagram pass opened story highlights on the three rivals' pages. Instagram warns that an account can see who viewed its story, so Brian's account may show as a viewer there. Two of its clicks landed on the edge of a home-feed post; it looked at the feed afterwards and saw nothing changed. Something was written to the clipboard once during a click.
- No tracker sheet has been built (`PLAN.md`, S.8).

## 2026-12-30 [Brian] the other products, with lively scenes

**Asked for:** Brian said to use as few credits as possible (the plan's credits must last the month; about two pictures a product is enough), to try the other products, and to stop making the backgrounds bland: put life and some fun into the pictures.

**Done.** One picture each for the three products with real stock that had a usable reference, on Nano Banana 2.1, 3:4 at 2K. 6 credits. All three worked first time, so no second pictures were made.

| Product | Scene | Reference used | Picture | Lettering, read at about a third of full size |
|---|---|---|---|---|
| Melt in Body Toner, Seoul Vanilla, 300 ml | An ice cream parlour: the bottle on a yellow counter, two vanilla cones in a chrome stand (one with a cherry and sprinkles), sprinkles scattered in front, a wall of pink and cream candy stripes | Knock's picture of the toner and butter together; the prompt said to use only the tall bottle on the left | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_164203_876dbf37-5db7-4e69-bc5e-c4cbbfa238c9.png) | "MELT IN / BODY / TONER / Seoul Vanilla" in red, correct. Raised "Knock," present. Pale yellow cap, correct |
| Firming Body Butter, Seoul Vanilla, 200 ml | A sundae: the jar in a glass banana-split dish between two scoops, whipped cream and a cherry on its lid, a wafer, a long spoon, yellow and white checked tiles, a baby-blue wall | Knock's front picture of the jar | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_164205_51cc9a52-827c-45d0-914e-277c9ee0b19c.png) | "FIRMING BODY / BUTTER / Seoul Vanilla" in red, correct. Yellow ribbed lid, correct |
| Firming Body Butter, Caramelt, 200 ml | A diner breakfast: the jar on top of five pancakes like the pat of butter, caramel running down the stack, caramel popcorn and cubes, a milkshake with a striped straw, pink and white diagonal stripes behind | Knock's picture of the butter and toner together with a discount badge; the prompt said to use only the jar and to leave out the badge and the squiggle | [open](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_164204_5fc6caa9-6f31-4b0f-a2d7-8d062562dbd5.png) | "FIRMING BODY / BUTTER" over "Caramelt" in script, correct. Caramel-brown lid, correct |

**Learned**

- A reference picture with two products in it works if the prompt says which one to use and what to leave out. No second product, badge or squiggle came through.
- Seoul Vanilla's large red lettering held. That was the untested risk.
- A lively scene did not hurt the lettering: a striped wall, checked tiles, sprinkles, a cherry on the lid. The product block of the prompt stays the same; only the scene paragraph changes.
- One picture a product was enough here. Make the second only when the first shows a fault.

**Credits.** 936.5 left. Today: 33.5 spent on 19 pictures (4 food panels, 12 test pictures, 3 product pictures).

**Checked, and how**

- Each picture was opened in the browser pane and looked at whole and at about a third of full size. The lettering was read at that size against Knock's reference pictures. Not read at full size, and not compared with a real jar or bottle.

**Not done**

- No reference exists yet for a single mini toner, the boxed sets, or the 100 ml washes that come in the sets. Those are 72 of the 112 pieces. Sandy has the minis and can photograph one.
- The Whipping Milk Wash (2 pieces) and the Blending Oil (2 pieces) were left out to save credits.

## 2026-12-30 [Brian] tests 3 to 5, the harder scenes

**Done.** The three harder scenes from `prompts/prompt-rules.md`, on Nano Banana 2.1 (the best model in test 2), the same single reference picture of the Caramelt toner, 3:4 at 2K, two pictures a scene. 12 credits. Balance after all of today's tests: 942.5 (970 at the start; 27.5 spent on 16 pictures).

| Test | Scene | Pictures | Result |
|---|---|---|---|
| 3 | The toner lying on a stack of pancakes on a white plate, from above | [a](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_162414_4e1a90dd-8c13-4842-8fd6-162c15979b12.png), [b](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_162414_5dcd94c6-0f31-49a5-a9f3-d6198cd649f3.png) | **Both good pictures.** The bottle lies at an angle across the pancakes with syrup beside it, hard light, peach surface. In (a), read enlarged, the small print is correct and the raised name is right |
| 4 | Served: the toner in the middle of a dinner plate with a fork, a knife and a cup of coffee, from above | [a](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_162454_6aa2dcef-9676-42de-b126-455ff00f239f.png), [b](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_162455_fe1ade43-11df-434b-bbb6-fa45b32efcb6.png) | **Both good.** Exactly the set-up asked for. In (b), read at full size, the small print is exact. The bottle is small in the frame, about 40% of the height |
| 5 | The toner standing in a pool of caramel sauce on a plate, with two caramel cubes | [a](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_162514_465b337c-4325-44a6-a2f7-c2393a6ca6b7.png), [b](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_162515_73cc7fe6-74a2-400a-8914-f6e99b35adec.png) | **Both good.** The sauce stays at the base rim, below the raised name. The name is mirrored in the sauce, as it would be in life. In (a), read enlarged, the small print is correct |

**What the test round says**

- **Higgsfield can hold this pack.** Across tests 2 to 5, 12 pictures with the product in them: the small print was right in every one that was read enlarged (9 of 9), and the raised "Knock," was right in 11 of 12 at the size checked. The one miss lost the comma.
- **Way 2 (the product drawn into the scene) works for the 300 ml toner**, including lying on food and standing in sauce. The launch does not have to rely on collages alone.
- **Nano Banana 2.1 is the model to use** for now: 8 of 8 usable, 2 credits a picture at 2K.
- The comma after "Knock" is small. In some pictures it reads more like a full stop. Check it on every picture.

**Checked, and how**

- All six were opened whole. Three (3a, 4b, 5a) were enlarged over the bottle, one of them to full size, and the lettering read against Knock's reference picture.
- 3b, 4a and 5b were looked at whole only; their small print was not read enlarged.

**Not checked**

- Nothing has been compared with a real bottle. The proportions and the colour of the cap were judged by eye against one studio picture.
- Only the Caramelt 300 ml toner has been tested. The Seoul Vanilla packs, with their large red lettering, have not. Nor have the body butter, the washes, the minis or the boxed sets.
- Hands, people, and more than one product in a picture have not been tried.
- The pictures have not been looked at on a phone, at the size a buyer sees.

## 2026-12-30 [Brian] test 2, the product in a scene, three models

**Asked for:** Brian said to find Knock's plain product pictures online, use them as stand-ins for the photos Sandy would have taken, and generate with them. He also said what Sandy has in hand: the body butter (200 ml) and the mini toners (100 ml). She does not have the 300 ml toner or the 300 ml wash.

**The stand-in references** (from Knock's US site, loaded into Sandy's Higgsfield account; never to be posted or used as cut-outs)

| Product | Picture | Higgsfield media id | Notes |
|---|---|---|---|
| Melt in Body Toner, Caramelt, 300 ml | [plain front on brown](https://cdn.shopify.com/s/files/1/0961/0022/1294/files/MELT-IN-BODY-TONER-CARAMELT-Knock-US-53487887614318.jpg) | `3e3594ff-40d1-415c-8a48-91f9c2f42143` | Clean. Reads "Melt in Body Toner" / "Caramelt", raised "Knock," |
| Firming Body Butter, Seoul Vanilla, 200 ml | [front, on a smear of cream](https://cdn.shopify.com/s/files/1/0961/0022/1294/files/1_ec16886d-2214-4b11-a403-0d15c01889ab.jpg) | `53de14ba-714a-48d0-b1b5-8e5b17c321fe` | Reads "FIRMING BODY" / "BUTTER" / "Seoul Vanilla". Not yet used |

Other pictures found, not yet loaded: the [three mini toners together](https://cdn.shopify.com/s/files/1/0961/0022/1294/files/US_50d45bdb-5974-4799-8545-64f3f1ff311d.jpg) (Pistachio, Zesty, Caramelt); the [Seoul Vanilla toner and butter together](https://cdn.shopify.com/s/files/1/0961/0022/1294/files/0cf5a1c31587109fd27a4e97f2fbd900_5a75daaf-be4a-4c71-a2a3-a2d06261a469.jpg) with ice cream; the [Caramelt butter and toner together](https://cdn.shopify.com/s/files/1/0961/0022/1294/files/US_26.12.______1_24e7d51e-98bf-4b97-a90c-0dcf0deac9a5.jpg) with a discount badge; the [milk wash with foam](https://cdn.shopify.com/s/files/1/0961/0022/1294/files/1_9eb1fd42-84af-4ab0-bb82-50bfd9ea3ac6.jpg). No plain single picture was found of the Caramelt butter closed, a single mini toner, or the Seoul Vanilla toner alone.

**Found on the way**

- **The mini toner is a different shape from the 300 ml one.** It is short and squat, about as wide as it is tall, with the same cap. A 300 ml reference cannot stand in for a mini. Sandy has the minis, so her own photos are the right reference for them.
- Knock's product pages give no measurements. The 300 ml toner was given as "about 14 cm tall" in the prompt; that is Claude's estimate from the picture's proportions, not a published figure.

**Test 2: one food, one product, on colour.** The same prompt (playbook set-up 3, Caramelt toner upright on soft peach with three caramel cubes and a pool of sauce), one reference picture, 3:4 at 2K, two pictures a model. Quoted 11.5 credits.

| Model | Picture | Small print | Raised "Knock," | Other |
|---|---|---|---|---|
| Nano Banana Pro (the job reports itself as `nano_banana_2`) | [1](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_161900_da2cf49c-762d-4af0-a282-34db150d6107.png) | correct | **the comma is missing or round the curve** | The bottle's shadow falls to the left, against the light asked for |
| Nano Banana Pro | [2](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_161900_bca7b802-032c-4551-a91e-2e15907581ff.png) | correct | correct | The bottle looks a little squatter than the reference |
| Nano Banana 2.1 | [3](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_161931_9c18ee9f-0e60-4067-b0c2-cd759c77c39d.png) | correct | correct | Right colour, right framing |
| Nano Banana 2.1 | [4](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_161931_3806f087-5ced-44bf-b875-2c34b596ada9.png) | correct | correct | Right colour, right framing |
| GPT Image 2.6 | [5](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_161959_8df32898-f5dd-4beb-af3f-a68b890dbbf6.png) | correct | correct, the crispest | Background came out dusty pink, not peach; bottle larger than asked |
| GPT Image 2.6 | [6](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_161959_f09a3e7b-6da6-4c81-8f33-a817af23a0e2.png) | correct | correct | Same |

- **Five of six kept the lettering.** That is far better than the outside tests suggested for this kind of pack.
- **Nano Banana 2.1 did best** on this scene: both right, and it obeyed the colour and the framing. GPT Image 2.6 drew the raised logo most sharply but drifted on colour and size. Nano Banana Pro was the weakest of the three here.
- In none of the six is one caramel cube clearly "cut in half" as asked. A small miss.

**Checked, and how**

- Each picture was opened in the browser pane, first whole, then enlarged to about half of full size over the bottle, and the lettering read against Knock's reference picture. Not checked at full size, and not against a real bottle.
- Proportions were judged by eye.

**Limits of this test**

- One easy scene: the product stands beside the food and nothing touches it.
- Two pictures a model is too few to rank them firmly.
- The reference is Knock's studio picture from the front only. The cap from above, the back and the sides have not been tested.

## 2026-12-30 [Brian] the Higgsfield connector, and test 1 (food panels)

**Asked for:** Brian added the Higgsfield connector to this Claude account and the first test was run: food only, no product and no label.

**Done**

- The connector works from this chat. Sandy's account is on Plus. 970 credits before, 966 after: 4 credits spent.
- Four pictures on Seedream 4.5, 3:4, 1728 x 2304, 1 credit each. They are in Sandy's Higgsfield library.

| # | Panel | Result | Link |
|---|---|---|---|
| 1 | Caramel cubes, first try | **Fail.** Photographic, but the cubes came out as coated sweets with a filling, and the cut pieces sit in the middle where the product goes | [picture](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_155135_e952338b-5f39-4d4e-89e1-d6f5c446eb95.png) |
| 2 | Caramel sauce over whipped cream | **Pass.** Piped cream with caramel pooled between. A pale rim shows in the top left corner; crop it | [picture](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_155136_b389d9ba-ab2d-4eb4-9e4b-a289681b1ec7.png) |
| 3 | Pancakes with syrup | **Pass as a picture, not as asked.** It came out from the side with syrup dripping down the stack, not from above, and a plate edge shows at the bottom left. Good enough to use; crop the corner | [picture](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_155134_d84698d3-78df-4c7b-9d42-1a8ecd492a4e.png) |
| 4 | Caramel cubes, second try, prompt corrected | **Pass.** Plain soft caramel, salt flakes in the top left, calm centre, fills the frame | [picture](https://d8j0ntlcm91z4.cloudfront.net/user_3O35gE99icIK3pU2g1M9bHVcZ1g/hf_20261230_155257_e1868b6c-dbe7-44a2-9997-55e2768d14bd.png) |

**Learned**

- Food-only pictures work first or second time and cost 1 credit. The teaser week and the collage backgrounds are safe to plan on.
- The light came out the same in all four (hard, from the upper left), so they sit together as a set.
- "Cut in half to show the inside" made the model invent a filling. Say what the food is made of all the way through.
- "Running over its edge" beat "from directly above": the model turned the camera to show the drip. Ask for one or the other.
- "No dish edge" was ignored twice. Plan to crop, or say "right to every edge".
- **Unlimited mode is not offered from this chat** (the connector reports it as unavailable here), so every picture made from Claude Code costs credits. On the Higgsfield website or in the Claude chat app the Plus plan's Unlimited models should apply.
- Quoted prices at 3:4: Seedream 4.5, 1 credit a picture. Nano Banana Pro at 2K, 2 credits a picture.
- 4:5 is offered on the Nano Banana models and GPT Image 2.6, not on Seedream 4.5.

**Checked, and how**

- Each picture was opened in the browser pane and looked at scaled to fit the pane, about a third of full size. They were not examined at full size.

**Not done**

- The collage itself: it needs Sandy's cut-out photo of the real product.
- Tests 2 to 5 (the product in the scene): they need the reference photos.

## 2026-12-30 [Brian] the answers, the first study and the Higgsfield notes

**Asked for:** Brian confirmed the earlier request, answered most of the open questions, sent five screenshots of the YesStyle order, and asked for the research to start. Later in the same chat he sent a third Kenyan seller (daisiesstoreke), raised bringing products from the USA, signed in to Instagram in the browser pane so more could be seen, and asked for many more businesses, websites and Pinterest, with a fun and bubbly feel.

**Done**

- `README.md`: the answers, the order as read from the screenshots, a full section on Knock (the six scents with their colours and foods, the products, what is inside the YesStyle sets), the feel Brian wants, the reselling position.
- `research/food-aesthetic-study.md`: 37 pictures seen by eye (30 from Knock's two Instagram accounts, 5 Beddies, 2 Rhode), and about 50 campaigns and small brands read as text.
- `research/competitors-kenya.md`: butter.nbo, honeyandhalo.ke, daisiesstoreke, the one Knock price found in Kenya, and what it means for Plush.
- `prompts/higgsfield-notes.md`: how Higgsfield works for this job, the Plus plan, the connector for Claude, three ways to make a picture, how to repair a label, sizes, Instagram's AI label rule.
- `research/food-aesthetic-study.md`, added later the same day: 32 more Instagram accounts (768 pictures), 25 food pictures on Knock's own sites with the packs described, and a partial look at Pinterest.
- `research/visual-playbook.md`: Brian's questions answered from the counts, seven set-ups ranked by how safely Higgsfield can make them, a colour plan, how one post is built.
- `research/website-study.md`: 31 sites, what makes a site fun and bubbly, what a Kenyan shop must show, a first shape for plush.co.ke.
- `prompts/prompt-rules.md`: the three ways, the reference photos, two templates, ready food panels for each scent, five test prompts, the checks.
- `PLAN.md`: statuses, the wider look (1.7), the website study (1.8), Pinterest (1.9), a *Later* section.

**Found, in short**

- Knock already pictures its products as food: body butter spread on toast, a balm stick served on a plate with a knife and fork, a jar sunk in cream and caramel. Desserts and baking, not fruit. One colour family per scent. Hard light.
- The two posts Brian sent (Knock's scent reel and the Beddies candle) are the same idea: close-up food panels for the scent notes with the real product laid on top as a cut-out. That needs no AI drawing of the label at all.
- Both Kenyan sellers have Knock in Caramelt. Neither styles a picture; all three sellers show a product in a hand with the price typed on. One Kenyan listing was found: KSh 5,049 with a 3 to 4 week wait.
- The order is now read in full and adds up to its US$2,065.48 subtotal: 112 Knock pieces, 54 Seoul Vanilla and 46 Caramelt. The YesStyle sets are a 100 ml toner with a 100 ml wash.
- Claude can run Higgsfield through Higgsfield's own connector, on the plan's credits.
- Since Dec 2, 2026 Instagram can stop recommending realistic AI pictures posted without its AI label.

**Checked, and how**

- Instagram accounts: opened in the browser pane and looked at. Not signed in at first (12 posts an account), then signed in as Brian for Knock's grid and butter.nbo. Nothing was liked, followed or sent.
- Higgsfield's two help pages on the connector: opened and read by Claude.
- Everything else from Higgsfield, the brands and the press: read by research passes as page text. The study marks which is which.

**Not checked**

- The wider look was done by research passes driving the browser; Claude in the main chat did not re-open what they saw. Their counts are from grid thumbnails, good to one or two an account.
- Websites: movement, checkout pages, and billie.com and stylevana.com were not seen.
- Stories and highlights on every Instagram account.
- Nothing has been tried in Higgsfield. Which model keeps Knock's label best is unknown until the test round.
- The words printed on each Knock pack.
- Whether customs will charge anything on the parcel. Brian expects not; YesStyle's terms put any duty on the buyer. Its terms on resale were not read either. Kenya's import rules (`PLAN.md`, C.1 to C.3) are as they were: not checked with anyone.
- The Vercel and Safaricom steps in Track B are still from general knowledge.

## 2026-12-30 [Brian] the folder, the saved context and the plan

**Asked for:** a thorough plan for Plush's Instagram launch pictures (food styling, made in Higgsfield), a separate folder inside the Sandstones project, a progress file, and the context saved so another chat can pick it up. Brian also said he bought plush.co.ke on Safaricom Domains and will connect it to Vercel in another chat.

**Done**

- Created this folder with `README.md` (the facts and nine open questions), `PLAN.md` (Track A the pictures, Track B the domain, and three checks before the parcel lands) and this file.
- Added the folder to the Sandstones notes (`CLAUDE.md`, `TASKS.md`, `PROGRESS.md`, `AGENT_HANDOFF.md`, `README.md`) so that Cursor and Claude Code both know it is here and is not Sandstones work.

**Checked, by web search on Dec 30, 2026**

- Knock is a real Korean body care brand, launched 2025. Its products and scents are in `README.md`.
- No shop called "YesStore" was found. YesStyle carries Knock. Brian has not yet confirmed which he meant.
- Higgsfield takes a product photo as a reference and has a product-placement tool. Its own guide says to check every label.

**Not checked**

- Knock's own site and Instagram have not been opened. The product list comes from retailers and press.
- Higgsfield's guides have not been read in full, and nothing has been tried in it.
- The Vercel and Safaricom steps in Track B are from general knowledge, not from their current pages.
- Kenya's import rules for cosmetics: the sources disagree. Nobody at KEBS or the courier has been asked.
- The study itself (phase 1) has not started.
