# The Plush planning site

A private website that shows the plan files as pages. Built Dec 30, 2026 by Claude Code.

- **Address:** https://plush-planning.vercel.app
- **Where it is hosted:** the Vercel project `plush-planning`, in the team "Ritho's projects". Brian chose that account on Dec 30, 2026 "for now".
- **Who can open it:** anyone with the passphrase. It is in `site/.passphrase` on this Mac and, since Dec 30, 2026, as a secret named `PLUSH_PASSPHRASE` in the Vercel project. It is never committed and was never typed into a chat.

## To update the site

**Push to GitHub.** That is all.

```bash
cd "Plush Body Care" && git add -A && git commit -m "What changed, in one line." && git push
```

Since Dec 30, 2026 the Vercel project is connected to the repository `Asteroidwave/Plush-Body-Care`. A push to `main` makes Vercel build the site and put it live, usually within a minute. Brian asked for this on Dec 30, 2026.

- Vercel runs `npm ci`, then `npm run build && npm run check` in `site/`. If the check finds a problem (a page that does not unlock, a link that goes nowhere, a plan word readable outside the lock), the build fails and the live site stays as it was.
- A push to any other branch makes a preview, which only someone signed in to the Vercel team can open.
- The settings Vercel uses are in `site/vercel.json` (build command, output folder, the no-index header) and in the project (root directory `site`).

## How it works

- `build.mjs` reads the markdown in `../business`, `../research`, `../prompts`, `../README.md` and `../PLAN.md` and writes the pages into `dist/`. **The markdown files stay the one source.** Change them, not the site.
- Every page, the search index and the tracker download are encrypted with the passphrase while the site is built. The browser unlocks them. Without the passphrase a visitor sees only the lock screen.
- `lock.json` holds the salt, which is not secret. It is committed so that every build locks the pages the same way, and a phone that remembers the passphrase keeps working after an update.
- Search engines are told to stay out (a `noindex` header and `robots.txt`).
- `check.mjs` proves each build: every page unlocks, every link and heading link lands, nothing from the plan is readable outside the lock.

A new plan file (March, April) needs one line in the `pages` list at the top of `build.mjs`.

**The calendar** (`/calendar/`) is a month grid drawn from the `dates` list in `build.mjs`: one line a date, with its kind (payday, selling, stock, decide, season), its words and the page section it links to. The home page's "next up" cards read the same list. To add a month sheet, add a line to `calMonths` with its colour and menu name. A date that changes in a plan file must be changed in that list too; the check catches a link that no longer lands, not a date that has moved.

## To change the passphrase

It lives in two places and both must change, or the site and this Mac disagree.

1. Open `site/.passphrase`, replace the words with at least four words of your own, and save.
2. Store the same words at Vercel, without showing them:

```bash
cd "Plush Body Care" && vercel env add PLUSH_PASSPHRASE --environment production,preview --sensitive --force --yes --scope rithos-projects < site/.passphrase
```

3. Push any change, or redeploy from the Vercel dashboard. Every device then asks for the new passphrase.

## To test a change on any computer

```bash
cd "Plush Body Care/site" && npm ci && npm run try
```

That builds a trial copy locked with throwaway words and runs the full check on it. It needs no passphrase, so it works in Sandra's sessions and in the cloud. `npm run build` builds the real site and works only on Brian's Mac and at Vercel; anywhere else it stops with a message that says to use `npm run try`.

## To look at it without publishing

```bash
cd "Plush Body Care/site" && PLUSH_PREVIEW_PASSPHRASE="any test words here" npm run build && npm run serve
```

That makes a throwaway copy locked with the test words, at http://localhost:4173. Run `npm run build` again afterwards so `dist/` holds the real one.

## If GitHub or the connection is down

`npm run deploy` in `site/` still works from this Mac: it builds and checks here, then uploads the source from the folder above for Vercel to build. It needs the Vercel command-line tool signed in (`vercel whoami`).

## Things to know

- **The Vercel project must stay connected to `Asteroidwave/Plush-Body-Care` and nothing else.** On Dec 30, 2026 `vercel link` tied the new project to the Sandstones repository by itself, which would have published that repository's files on the next push. It was disconnected at once and nothing was deployed from it. Do not run `vercel link` in this folder; the link file is `.vercel/project.json` at the top of the Plush folder.
- **The passphrase is now also held by Vercel,** as a secret that cannot be read back. That was the price of building there: anyone who can change the Vercel project could build the pages unlocked. Before this, only this Mac held it.
- `.vercelignore` lists what the Vercel tool must never upload from this Mac. The passphrase file is on it.
- The lock is only as strong as the passphrase. Five random words is strong. A short or guessable phrase is not, because someone who has the address can try phrases on their own computer.
