# The Plush planning site

A private website that shows the plan files as pages. Built Dec 30, 2026 by Claude Code.

- **Address:** https://plush-planning.vercel.app
- **Where it is hosted:** the Vercel project `plush-planning`, in the team "Ritho's projects". Brian chose that account on Dec 30, 2026 "for now".
- **Who can open it:** anyone with the passphrase. It is in `site/.passphrase` on this Mac, and nowhere else. It is never committed and was never typed into a chat.

## How it works

- `build.mjs` reads the markdown in `../business`, `../research`, `../prompts`, `../README.md` and `../PLAN.md` and writes the pages into `dist/`. **The markdown files stay the one source.** Change them, not the site.
- Every page, the search index and the tracker download are encrypted with the passphrase before they leave this Mac. The browser unlocks them. Without the passphrase a visitor, or Vercel, sees only the lock screen.
- Search engines are told to stay out (a `noindex` header and `robots.txt`).
- `check.mjs` proves each build: every page unlocks, every link and heading link lands, nothing from the plan is readable outside the lock.

## To update the site after the plan files change

```bash
cd "Plush Body Care/site" && npm run deploy
```

That builds, checks and uploads. It needs the Vercel command-line tool signed in to the account (`vercel whoami`).

A new plan file (March, April) needs one line in the `pages` list at the top of `build.mjs`.

**The calendar** (`/calendar/`) is a month grid drawn from the `dates` list in `build.mjs`: one line a date, with its kind (payday, selling, stock, decide, season), its words and the page section it links to. The home page's "next up" cards read the same list. To add a month sheet, add a line to `calMonths` with its colour and menu name. A date that changes in a plan file must be changed in that list too; the check catches a link that no longer lands, not a date that has moved.

## To change the passphrase

Open `site/.passphrase`, replace the words with at least four words of your own, save, and run the deploy command. Every device then asks for the new one.

## To look at it without deploying

```bash
cd "Plush Body Care/site" && PLUSH_PREVIEW_PASSPHRASE="any test words here" npm run build && npm run serve
```

That makes a throwaway copy locked with the test words, at http://localhost:4173. The check refuses to pass a preview copy, so it cannot be deployed by mistake. Run `npm run build` again before deploying.

## Two things to know

- **Do not run `vercel link` in this folder again.** On Dec 30, 2026 it tied the new project to the Sandstones GitHub repository by itself, which would have published the repository's files on the next push. It was disconnected at once and nothing was deployed from it. The project must stay with no Git repository connected.
- The lock is only as strong as the passphrase. Five random words is strong. A short or guessable phrase is not, because someone who has the address can try phrases on their own computer.
