// Builds the private Plush planning site into ./dist.
// Source of truth: the markdown files in ../business, ../research, ../prompts, ../README.md, ../PLAN.md.
// Every page is encrypted with the passphrase in ./.passphrase (never committed); the browser unlocks it.
// Run: npm run build
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const dist = path.join(here, 'dist');

// ---------------------------------------------------------------- pages
const pages = [
  { slug: '', nav: 'Home', section: 'The plan', kind: 'home' },
  { slug: 'calendar', nav: 'Calendar', section: 'The plan', kind: 'calendar', blurb: 'Every date, month by month' },
  { slug: 'quarter', nav: 'The quarter', section: 'The plan', src: 'business/quarter-1-2027.md', blurb: 'Seasons, menus, offers, platforms, packaging, open questions' },
  { slug: 'january', nav: 'January', section: 'The plan', src: 'business/january-2027.md', blurb: 'The opening month, day by day' },
  { slug: 'february', nav: 'February', section: 'The plan', src: 'business/february-2027.md', blurb: "Valentine's, then new on the menu" },
  { slug: 'stock-and-money', nav: 'Stock and money', section: 'The plan', src: 'business/stock-and-money.md', blurb: 'Cost, customs, when and how much to reorder' },
  { slug: 'next-brands', nav: 'What to sell next', section: 'The plan', src: 'business/next-brands.md', blurb: 'After Knock: products, a worked basket, suppliers' },
  { slug: 'tracker', nav: 'The tracker', section: 'The plan', kind: 'tracker', blurb: 'The stock and orders spreadsheet' },

  { slug: 'look', nav: 'The look', section: 'Pictures', src: 'research/visual-playbook.md', blurb: 'What Plush pictures look like' },
  { slug: 'prompt-rules', nav: 'Prompt rules', section: 'Pictures', src: 'prompts/prompt-rules.md', blurb: 'How to write a Plush picture prompt' },
  { slug: 'higgsfield', nav: 'Higgsfield notes', section: 'Pictures', src: 'prompts/higgsfield-notes.md', blurb: 'How the picture tool works' },

  { slug: 'research/calendar', nav: 'Kenya: dates and platforms', section: 'Research', src: 'research/kenya-calendar-and-channels.md', blurb: 'Holidays, paydays, TikTok, Instagram, delivery, M-Pesa' },
  { slug: 'research/sellers', nav: 'Kenyan sellers: best sellers', section: 'Research', src: 'research/kenya-sellers-bestsellers.md', blurb: 'Ten Instagram shops, seen by eye' },
  { slug: 'research/competitors', nav: 'Kenyan sellers: first look', section: 'Research', src: 'research/competitors-kenya.md', blurb: 'The three shops Brian named' },
  { slug: 'research/brands', nav: 'Brands worth a look', section: 'Research', src: 'research/brands-pipeline.md', blurb: 'Korean and US body care, and 2027 trends' },
  { slug: 'research/sourcing', nav: 'Sourcing and shipping', section: 'Research', src: 'research/sourcing-and-shipping.md', blurb: 'Wholesale, freight, import charges' },
  { slug: 'research/planning', nav: 'How brands plan', section: 'Research', src: 'research/how-brands-plan.md', blurb: 'Stock, discounts, launches, packaging' },
  { slug: 'research/food-study', nav: 'Food pictures: the study', section: 'Research', src: 'research/food-aesthetic-study.md', blurb: 'Every picture looked at' },
  { slug: 'research/websites', nav: 'Websites: the study', section: 'Research', src: 'research/website-study.md', blurb: '31 sites, and a shape for plush.co.ke' },

  { slug: 'business', nav: 'The business', section: 'About', src: 'README.md', blurb: 'The facts, the first order, about Knock' },
  { slug: 'work-plan', nav: 'Work plan', section: 'About', src: 'PLAN.md', blurb: 'Every step and its status' },
];
const url = (p) => (p.slug ? `/${p.slug}/` : '/');
const bySrc = new Map(pages.filter((p) => p.src).map((p) => [path.basename(p.src), p]));
bySrc.set('plush-tracker.xlsx', pages.find((p) => p.slug === 'tracker'));

// ---------------------------------------------------------------- the lock
const norm = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
const passFile = path.join(here, '.passphrase');
if (!fs.existsSync(passFile)) {
  // Five random everyday words. Written to a file, never printed.
  const words = fs.readFileSync('/usr/share/dict/words', 'utf8').split('\n').filter((w) => /^[a-z]{4,7}$/.test(w));
  const pick = Array.from({ length: 5 }, () => words[crypto.randomInt(words.length)]);
  fs.writeFileSync(passFile, pick.join(' ') + '\n', { mode: 0o600 });
  console.log('A new passphrase was written to site/.passphrase (not shown here).');
}
// PLUSH_PREVIEW_PASSPHRASE builds a throwaway copy for looking at locally. Never deploy a build made with it.
const preview = process.env.PLUSH_PREVIEW_PASSPHRASE;
const passphrase = norm(preview || fs.readFileSync(passFile, 'utf8'));
if (preview) console.log('PREVIEW BUILD: locked with the preview passphrase, not the real one. Rebuild before deploying.');
if (passphrase.length < 12) throw new Error('The passphrase in site/.passphrase is too short. Use at least four words.');
const lockFile = path.join(here, 'lock.json');
if (!fs.existsSync(lockFile)) {
  fs.writeFileSync(lockFile, JSON.stringify({ salt: crypto.randomBytes(16).toString('base64'), iterations: 250000 }, null, 2) + '\n');
}
const lock = JSON.parse(fs.readFileSync(lockFile, 'utf8'));
const key = crypto.pbkdf2Sync(passphrase, Buffer.from(lock.salt, 'base64'), lock.iterations, 32, 'sha256');
function seal(buf) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key, iv);
  return Buffer.concat([iv, c.update(buf), c.final(), c.getAuthTag()]);
}

// ---------------------------------------------------------------- markdown
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';

function renderDoc(srcRel) {
  const md = new MarkdownIt({ html: false, linkify: false, typographer: false });
  const used = new Map();
  const toc = [];
  let h1 = null;
  md.renderer.rules.table_open = () => '<div class="table-wrap" tabindex="0" role="region" aria-label="Table, scroll sideways if it is cut off"><table>';
  md.renderer.rules.table_close = () => '</table></div>';
  const defaultLink = md.renderer.rules.link_open || ((t, i, o, e, self) => self.renderToken(t, i, o));
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const href = tokens[idx].attrGet('href') || '';
    if (/^https?:/.test(href)) { tokens[idx].attrSet('target', '_blank'); tokens[idx].attrSet('rel', 'noopener noreferrer'); }
    else {
      // a link to another plan file becomes a link to its page
      const m = href.match(/^(?:\.\.?\/)*(?:[\w-]+\/)*([\w.-]+\.(?:md|xlsx))(#.*)?$/);
      const p = m && bySrc.get(m[1]);
      if (p) tokens[idx].attrSet('href', url(p) + (m[2] || ''));
    }
    return defaultLink(tokens, idx, options, env, self);
  };
  md.renderer.rules.heading_open = (tokens, idx) => {
    const text = tokens[idx + 1].children.map((c) => c.content).join('');
    let id = slugify(text);
    const n = used.get(id) || 0; used.set(id, n + 1); if (n) id = `${id}-${n + 1}`;
    if (tokens[idx].tag === 'h2') toc.push({ id, text });
    return `<${tokens[idx].tag} id="${id}">`;
  };
  let src = fs.readFileSync(path.join(root, srcRel), 'utf8');
  // The page's own title: the first "# " line. Research files open with a "Researched ..." line first.
  src = src.replace(/^# (.+)$/m, (m, t) => { if (h1 === null) { h1 = t.trim(); return ''; } return m; });
  let html = md.render(src);
  // `some/file.md` becomes a link to that page.
  html = html.replace(/<code>([^<]*)<\/code>/g, (m, inner) => {
    const f = inner.match(/^(?:\.\.\/)?(?:[\w-]+\/)*([\w.-]+\.(?:md|xlsx))$/);
    const p = f && bySrc.get(f[1]);
    return p ? `<a class="ref" href="${url(p)}">${esc(p.nav)}</a>` : m;
  });
  return { html, toc, h1 };
}
const textOf = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();

// ---------------------------------------------------------------- the calendar on the home page
const dates = [
  ['2026-12-31', 'selling', 'Set-up week begins: accounts, till, packaging', '/january/#the-set-up-week-dec-31-to-jan-7'],
  ['2027-01-04', 'season', 'Schools open. Fees are paid', '/quarter/#the-seasons-january-to-april'],
  ['2027-01-05', 'selling', 'Order the stickers and cards by today', '/january/#the-set-up-week-dec-31-to-jan-7'],
  ['2027-01-08', 'selling', 'Teasers start: "something sweet is landing"', '/january/#the-teaser-week-jan-8-to-14-something-sweet-is-landing'],
  ['2027-01-12', 'selling', 'The first taste list opens', '/january/#the-teaser-week-jan-8-to-14-something-sweet-is-landing'],
  ['2027-01-14', 'decide', 'Decision date 0: names on the first taste list', '/stock-and-money/#the-gates-when-to-decide-what'],
  ['2027-01-15', 'stock', 'Parcel 1 lands. Count, check, photograph', '/january/#the-parcel-lands-jan-15-to-17'],
  ['2027-01-16', 'stock', 'Photograph every product. Send the creators their sets', '/january/#the-parcel-lands-jan-15-to-17'],
  ['2027-01-17', 'decide', 'Fix the prices, now that customs is known', '/january/#the-parcel-lands-jan-15-to-17'],
  ['2027-01-18', 'selling', 'The menu goes to the first taste list, 6 pm', '/january/#the-quiet-opening-jan-18-to-28'],
  ['2027-01-19', 'selling', 'Open to everyone', '/january/#the-quiet-opening-jan-18-to-28'],
  ['2027-01-22', 'decide', 'Decision date 1: the first four days', '/stock-and-money/#the-gates-when-to-decide-what'],
  ['2027-01-25', 'selling', '"Book it now, pay on payday" opens', '/january/#the-quiet-opening-jan-18-to-28'],
  ['2027-01-27', 'stock', 'Pre-orders for order 2 open', '/stock-and-money/#pre-orders-letting-buyers-pay-for-the-next-order'],
  ['2027-01-28', 'selling', 'The payday advert starts', '/january/#payday-weekend-jan-29-to-feb-2-the-real-opening'],
  ['2027-01-29', 'payday', 'Payday: the real opening', '/january/#payday-weekend-jan-29-to-feb-2-the-real-opening'],
  ['2027-01-31', 'decide', 'The January count. Decision date 2: order 2', '/stock-and-money/#the-gates-when-to-decide-what'],
  ['2027-02-01', 'stock', "Order 2 placed. Valentine's menu goes up", '/february/#day-by-day-jan-31-to-feb-14'],
  ['2027-02-03', 'selling', "Valentine's menu to the WhatsApp list. Buy the wrap", '/february/#day-by-day-jan-31-to-feb-14'],
  ['2027-02-05', 'selling', "Valentine's advert starts. Rider booked", '/february/#the-delivery-days'],
  ['2027-02-08', 'season', 'Ramadan expected to begin', '/february/#ramadan-from-about-feb-8'],
  ['2027-02-10', 'selling', "Valentine's: last orders for upcountry, noon", '/february/#the-delivery-days'],
  ['2027-02-11', 'selling', "Valentine's: last orders for Friday office delivery, noon", '/february/#the-delivery-days'],
  ['2027-02-12', 'selling', "Valentine's: last orders for Nairobi, 6 pm", '/february/#the-delivery-days'],
  ['2027-02-13', 'selling', "Valentine's deliveries", '/february/#the-delivery-days'],
  ['2027-02-14', 'season', "Valentine's Day. Decision date 3 in the evening", '/february/#the-delivery-days'],
  ['2027-02-15', 'selling', 'Pre-orders open for what is landing', '/february/#the-quiet-stretch-feb-15-to-24'],
  ['2027-02-17', 'selling', 'Test the local picture: Caramelt, mandazi and chai', '/february/#the-quiet-stretch-feb-15-to-24'],
  ['2027-02-19', 'season', 'School half-term begins (to Feb 28)', '/february/#the-quiet-stretch-feb-15-to-24'],
  ['2027-02-22', 'decide', 'The March plan is written by today', '/february/#the-quiet-stretch-feb-15-to-24'],
  ['2027-02-23', 'stock', 'Order 2 lands, about now', '/february/#order-2-lands'],
  ['2027-02-26', 'payday', 'Payday: "new on the menu". Eid orders open', '/february/#payday-new-on-the-menu-feb-25-to-mar-2'],
  ['2027-02-28', 'decide', 'The February count. Decision date 4', '/stock-and-money/#the-gates-when-to-decide-what'],
  ['2027-03-01', 'stock', 'Order 3 placed', '/stock-and-money/#the-quarter-as-a-worked-example'],
  ['2027-03-05', 'selling', 'Her week starts', '/quarter/#march-the-treat-table'],
  ['2027-03-08', 'season', "International Women's Day. Eid gifts delivered by today", '/quarter/#march-the-treat-table'],
  ['2027-03-09', 'season', 'Idd-ul-Fitr, today or tomorrow', '/quarter/#march-the-treat-table'],
  ['2027-03-19', 'selling', 'Easter treats', '/quarter/#march-the-treat-table'],
  ['2027-03-22', 'decide', 'The April plan is written by today', '/work-plan/#track-c-selling-the-quarter-plan'],
  ['2027-03-24', 'stock', 'Order 3 lands, about now', '/stock-and-money/#the-quarter-as-a-worked-example'],
  ['2027-03-25', 'selling', 'Last deliveries before Easter', '/quarter/#march-the-treat-table'],
  ['2027-03-26', 'season', 'Good Friday. Easter runs to Mon Mar 29', '/quarter/#march-the-treat-table'],
  ['2027-03-28', 'decide', 'Decision date 5: the quarter so far', '/stock-and-money/#the-gates-when-to-decide-what'],
  ['2027-03-30', 'stock', "Order 4 placed by today, for Mother's Day", '/stock-and-money/#the-quarter-as-a-worked-example'],
  ['2027-03-31', 'payday', 'Payday: the April menu', '/quarter/#april-the-rainy-day-menu-then-for-mum'],
  ['2027-04-01', 'selling', 'The rainy day menu begins', '/quarter/#april-the-rainy-day-menu-then-for-mum'],
  ['2027-04-02', 'season', 'Schools close: senior and secondary', '/quarter/#the-seasons-january-to-april'],
  ['2027-04-09', 'season', 'Schools close: primary and junior', '/quarter/#the-seasons-january-to-april'],
  ['2027-04-19', 'selling', "Mother's Day orders open", '/quarter/#april-the-rainy-day-menu-then-for-mum'],
  ['2027-04-23', 'stock', 'Order 4 lands, about now', '/stock-and-money/#the-quarter-as-a-worked-example'],
  ['2027-04-25', 'decide', 'The quarter review. Decision date 6', '/stock-and-money/#the-gates-when-to-decide-what'],
  ['2027-04-30', 'payday', "Payday, inside the Mother's Day push", '/quarter/#april-the-rainy-day-menu-then-for-mum'],
  ['2027-05-03', 'season', 'Schools open. Fees again', '/quarter/#the-seasons-january-to-april'],
  ['2027-05-05', 'selling', "Mother's Day: last orders for upcountry", '/quarter/#april-the-rainy-day-menu-then-for-mum'],
  ['2027-05-07', 'selling', "Mother's Day: last orders for Nairobi", '/quarter/#april-the-rainy-day-menu-then-for-mum'],
  ['2027-05-09', 'season', "Mother's Day", '/quarter/#april-the-rainy-day-menu-then-for-mum'],
].map(([d, kind, label, href]) => ({ d, kind, label, href }));

const calMonths = [
  { ym: '2026-12', tone: 'orange', menu: 'getting ready' },
  { ym: '2027-01', tone: 'peach', menu: 'now serving' },
  { ym: '2027-02', tone: 'pink', menu: 'sweet on you' },
  { ym: '2027-03', tone: 'mint', menu: 'the treat table' },
  { ym: '2027-04', tone: 'blue', menu: 'the rainy day menu' },
  { ym: '2027-05', tone: 'butter', menu: 'for mum' },
];
const datesJson = () => `<script type="application/json" id="dates">${JSON.stringify(dates).replace(/</g, '\\u003c')}</script>`;

function calendarHtml() {
  return `
  <div class="calpage" data-calendar>
    <div class="cal-view">
      <div class="cal-bar">
        <h1 class="cal-title">Calendar</h1>
        <div class="cal-tabs" aria-label="Months"></div>
        <div class="cal-actions">
          <button type="button" class="round-btn" data-cal-prev aria-label="The month before" title="The month before (left arrow)">&#8249;</button>
          <button type="button" class="pill" data-cal-today>Today</button>
          <button type="button" class="round-btn" data-cal-next aria-label="The month after" title="The month after (right arrow)">&#8250;</button>
          <button type="button" class="pill cal-full-btn" data-cal-full aria-pressed="false">Fill the screen</button>
        </div>
      </div>
      <div class="cal-stage">
        <div class="cal-back" aria-hidden="true"></div>
        <div class="sheet" id="sheet"></div>
        <div class="cal-rings" aria-hidden="true"></div>
      </div>
    </div>
    <p class="sr-only" aria-live="polite" id="cal-live"></p>
    <section class="agenda" aria-labelledby="agenda-h">
      <h2 id="agenda-h">This month</h2>
      <p class="key"><span class="chip k-payday">payday</span><span class="chip k-selling">selling</span><span class="chip k-stock">stock</span><span class="chip k-decide">decide</span><span class="chip k-season">the season</span></p>
      <ol class="cal" id="agenda"></ol>
    </section>
    ${datesJson()}
    <script type="application/json" id="cal-months">${JSON.stringify(calMonths)}</script>
  </div>`;
}

const months = [
  { tone: 'peach', name: 'January', menu: 'now serving', href: '/january/', cta: 'Open January',
    facts: [['The season', 'Njaanuary. Money returns on Fri Jan 29'], ['Leads with', 'The tasting set as the way in; the toner as the hero'], ['The offer', 'At payday: free Nairobi delivery over KSh 6,500, "the full course", a gift in the first 20 orders'], ['Stock', 'Parcel 1 lands about Jan 15']] },
  { tone: 'pink', name: 'February', menu: 'sweet on you', href: '/february/', cta: 'Open February',
    facts: [['The season', "Valentine's, Sun Feb 14, mid-month. Ramadan from about Feb 8"], ['Leads with', 'Tasting sets, wrapped, with a card in handwriting'], ['The offer', 'Free wrap and card. No price cut'], ['Stock', 'Order 2 placed Feb 1, lands about Feb 23']] },
  { tone: 'mint', name: 'March', menu: 'the treat table', href: '/quarter/#march-the-treat-table', cta: 'Open the outline',
    facts: [['The season', "Women's Day Mar 8, Eid Mar 9 or 10, Easter Mar 26 to 29"], ['Leads with', 'Hand creams, sets and minis as small gifts'], ['The offer', 'A gift to a women\'s cause for each order; an Easter story game'], ['Stock', 'Order 3 placed Mar 1, lands about Mar 24']] },
  { tone: 'blue', name: 'April', menu: 'the rainy day menu', href: '/quarter/#april-the-rainy-day-menu-then-for-mum', cta: 'Open the outline',
    facts: [['The season', "The long rains. School holidays. Mother's Day is Sun May 9"], ['Leads with', "Body butter and wash; then Mother's Day boxes"], ['The offer', 'Plush writes the card and delivers to mum anywhere in Kenya'], ['Stock', 'Order 4 placed by Mar 30, lands about Apr 23']] },
];

const remember = [
  ['Customs is the biggest risk.', 'Charged in full it is about 61% of a parcel\'s value. Keep every YesStyle order under US$1,000 so the refund applies.', '/stock-and-money/#what-customs-would-cost'],
  ['Margin is about 30%, so no percent-off sales.', 'Offers are free delivery over a set amount, a bundle, a small gift and a stamp card, at payday only.', '/quarter/#discounts'],
  ['The four paydays are the four peaks.', 'Jan 29, Feb 26, Mar 31, Apr 30. Each push starts the day before and runs five or six days.', '/quarter/#the-seasons-january-to-april'],
  ['Order on about the 1st.', 'It lands about three and a half weeks later, before the next payday. Reorder when what is left would last five weeks.', '/stock-and-money/#the-short-version'],
  ['TikTok is a main channel.', 'It reaches about five times as many Kenyans as Instagram. Every sale still closes on WhatsApp or in DMs.', '/quarter/#the-three-platforms-and-whatsapp'],
  ['After Knock, more Knock.', "Its hand cream, butter stick and discovery set, then a second Korean scent brand.", '/next-brands/#the-short-version'],
];

function homeHtml() {
  const card = (m) => `
    <article class="month tone-${m.tone}">
      <p class="month-name">${m.name}</p>
      <h3 class="month-menu">"${esc(m.menu)}"</h3>
      <dl>${m.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      <a class="pill" href="${m.href}">${m.cta}</a>
    </article>`;
  const go = pages.filter((p) => p.slug && ['stock-and-money', 'next-brands', 'tracker', 'look', 'research/calendar', 'research/sellers', 'business', 'quarter'].includes(p.slug));
  return `
  <header class="hero">
    <p class="sticker">private · for Sandy and Brian</p>
    <h1><span class="wordmark">plush</span> planning</h1>
    <p class="lede">The plan for January to April 2027, in one place: what to sell, when, at what price, and when to order more.</p>
    <p class="strip" aria-hidden="true">now serving · sweet on you · the treat table · the rainy day menu · for mum · now serving · sweet on you · the treat table · the rainy day menu · for mum</p>
  </header>

  <section aria-labelledby="next-h">
    <div class="section-head"><h2 id="next-h">Next up</h2><a href="/calendar/">Open the calendar</a></div>
    <ol class="next" id="next-up"></ol>
  </section>

  <section aria-labelledby="months-h">
    <h2 id="months-h">The four months</h2>
    <div class="months">${months.map(card).join('')}</div>
  </section>

  <section aria-labelledby="keep-h">
    <h2 id="keep-h">Six things to keep in mind</h2>
    <ol class="keep">${remember.map(([a, b, h]) => `<li><a href="${h}"><strong>${esc(a)}</strong> <span>${esc(b)}</span></a></li>`).join('')}</ol>
  </section>

  <section aria-labelledby="go-h">
    <h2 id="go-h">Go to</h2>
    <ul class="go">${go.map((p) => `<li><a href="${url(p)}"><strong>${esc(p.nav)}</strong><span>${esc(p.blurb || '')}</span></a></li>`).join('')}</ul>
    <p class="note">Eleven questions are still open for Sandy and Brian. <a href="/quarter/#questions-for-sandy-and-brian">See the questions</a>.</p>
  </section>

  <section aria-labelledby="calendar-h">
    <h2 id="calendar-h">The calendar</h2>
    <a class="cal-cta" href="/calendar/"><span class="cal-cta-page" aria-hidden="true"><b>JAN</b><i>29</i></span><span><strong>Open the calendar</strong><span>Every date in the plan, month by month, from the set-up week to Mother's Day.</span></span></a>
  </section>
  ${datesJson()}`;
}

function trackerHtml() {
  return `
  <h1>The tracker</h1>
  <p class="lede">One spreadsheet for stock, orders and money. The first parcel is already in it.</p>
  <p><button class="pill pill-solid" type="button" data-download="/files/tracker.bin" data-name="plush-tracker.xlsx">Download plush-tracker.xlsx</button> <span class="note" id="dl-status" role="status"></span></p>
  <h2 id="set-it-up">Set it up, once</h2>
  <ol>
    <li>Download the file with the button above.</li>
    <li>Upload it to Sandy's own Google Drive and open it with Google Sheets, so it works on a phone.</li>
    <li>Keep that copy as the working one. The download here stays an empty template.</li>
  </ol>
  <p class="note">It has not been opened in Excel or Google Sheets yet. Its sums were checked with test sales, but the first opening is the real test: look at the drop-down menus on Orders and the colours on Products.</p>
  <h2 id="the-sheets">The sheets</h2>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Table, scroll sideways if it is cut off"><table>
    <thead><tr><th>Sheet</th><th>What it does</th></tr></thead><tbody>
    <tr><td>Start here</td><td>How to use it, in plain steps</td></tr>
    <tr><td>Orders</td><td>One row for each product in each order. The only sheet used every day</td></tr>
    <tr><td>Products</td><td>What is left, the pace, weeks of cover, and an action for each product: Reorder, Bundle it or Sold out</td></tr>
    <tr><td>Weeks</td><td>Sales and orders by week against the one-a-day target, with the plan's dates beside them</td></tr>
    <tr><td>Money</td><td>The three pots, profit by month, and where buyers came from</td></tr>
    <tr><td>Spending</td><td>Adverts, packaging, stock orders, customs</td></tr>
    <tr><td>Stock orders</td><td>When each order is due, whether it is under YesStyle's US$1,000 line, and the last day to claim a customs refund</td></tr>
    <tr><td>Decision dates</td><td>The plan's seven dates, each with its count and a verdict</td></tr>
    <tr><td>Settings, Lists</td><td>The exchange rate, the reorder line, the shares, the drop-down choices</td></tr>
    </tbody></table></div>
  <h2 id="three-rules">Three rules</h2>
  <ul>
    <li><strong>Yellow cells are typed in.</strong> White cells work themselves out; typing in one replaces its sum.</li>
    <li><strong>Do not type over a price or a cost once sales have begun.</strong> Past orders read their price from Products and would change with it. Add a new row with a new code.</li>
    <li><strong>First names and areas only.</strong> No phone numbers and no full names.</li>
  </ul>
  <p>The rules behind the numbers are in <a class="ref" href="/stock-and-money/">Stock and money</a>.</p>`;
}

// ---------------------------------------------------------------- the frame around every page
function navHtml(current) {
  const sections = [...new Set(pages.map((p) => p.section))];
  return sections.map((s) => `
    <p class="nav-h">${esc(s)}</p>
    <ul>${pages.filter((p) => p.section === s).map((p) => `<li><a href="${url(p)}"${p === current ? ' aria-current="page"' : ''}>${esc(p.nav)}</a></li>`).join('')}</ul>`).join('');
}
function frame(page, body, toc) {
  const i = pages.indexOf(page);
  const prev = pages[i - 1]; const next = pages[i + 1];
  const tocHtml = toc && toc.length > 2 ? `
    <details class="toc"${toc.length <= 14 ? ' open' : ''}><summary>On this page</summary>
      <ol>${toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol>
    </details>` : '';
  return `
  <div class="topbar">
    <button type="button" class="menu-btn" data-nav-toggle aria-expanded="false" aria-controls="sidebar">Menu</button>
    <a class="brand" href="/"><span class="wordmark">plush</span> planning</a>
  </div>
  <div class="scrim" data-nav-close hidden></div>
  <nav id="sidebar" class="sidebar" aria-label="Pages">
    <a class="brand" href="/"><span class="wordmark">plush</span> planning</a>
    <form class="search" role="search" data-search>
      <label for="q">Search the plan</label>
      <input id="q" name="q" type="search" autocomplete="off" spellcheck="false" placeholder="payday, customs, hand cream…">
    </form>
    <div class="results" id="results" aria-live="polite"></div>
    <div class="nav-list">${navHtml(page)}</div>
    <p class="side-foot"><button type="button" class="link-btn" data-lock>Lock this device</button><br>Built ${esc(builtOn)} from the plan files.</p>
  </nav>
  <main id="main" class="main${page.kind === 'home' ? ' home' : ''}${page.kind === 'calendar' ? ' calmain' : ''}" tabindex="-1">
    <article class="doc">
      ${page.kind === 'home' ? '' : tocHtml}
      ${body}
    </article>
    <footer class="pager">
      ${prev ? `<a class="prev" href="${url(prev)}"><span>Before</span>${esc(prev.nav)}</a>` : '<span></span>'}
      ${next ? `<a class="next-link" href="${url(next)}"><span>Next</span>${esc(next.nav)}</a>` : '<span></span>'}
    </footer>
  </main>`;
}

const builtOn = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const assetV = crypto.createHash('sha1').update(fs.readFileSync(path.join(here, 'src/styles.css'))).update(fs.readFileSync(path.join(here, 'src/app.js'))).digest('hex').slice(0, 8);

function shell(payloadB64) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<meta name="theme-color" content="#FFF8F1">
<title>Plush planning</title>
<link rel="preload" href="/assets/fonts/fredoka.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/nunito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/styles.css?v=${assetV}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='15' fill='%23D7263D'/%3E%3Ctext x='16' y='22' font-size='18' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'%3Ep%3C/text%3E%3C/svg%3E">
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<div id="lock" class="lock" hidden>
  <form class="lock-card" id="lock-form" autocomplete="on">
    <p class="sticker">private</p>
    <h1><span class="wordmark">plush</span> planning</h1>
    <p>This page is locked. Type the passphrase to open it.</p>
    <label for="pass">Passphrase</label>
    <input id="pass" name="password" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" required>
    <label class="check"><input type="checkbox" id="keep" checked> Remember on this device</label>
    <button class="pill pill-solid" type="submit">Open</button>
    <p class="lock-msg" id="lock-msg" role="alert"></p>
  </form>
</div>
<div id="app"></div>
<noscript><p style="padding:2rem">This page needs JavaScript to unlock.</p></noscript>
<script id="enc" type="application/json">${JSON.stringify({ s: lock.salt, i: lock.iterations, d: payloadB64 })}</script>
<script src="/assets/app.js?v=${assetV}" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------- build
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(path.join(dist, 'assets/fonts'), { recursive: true });
fs.mkdirSync(path.join(dist, 'files'), { recursive: true });

const search = [];
let count = 0;
for (const page of pages) {
  let body; let toc = []; let title = page.nav;
  if (page.kind === 'home') { body = homeHtml(); title = 'Home'; }
  else if (page.kind === 'calendar') { body = calendarHtml(); title = 'Calendar'; }
  else if (page.kind === 'tracker') { body = trackerHtml(); toc = [{ id: 'set-it-up', text: 'Set it up, once' }, { id: 'the-sheets', text: 'The sheets' }, { id: 'three-rules', text: 'Three rules' }]; }
  else {
    const r = renderDoc(page.src);
    body = `<h1>${esc(r.h1 || page.nav)}</h1>${r.html}`; toc = r.toc; title = r.h1 || page.nav;
  }
  // search index: one entry per h2 section
  if (page.kind !== 'home' && page.kind !== 'calendar') {
    const parts = body.split(/(?=<h2 id=")/);
    for (const part of parts) {
      const m = part.match(/^<h2 id="([^"]+)">([\s\S]*?)<\/h2>/);
      const text = textOf(part);
      if (!text) continue;
      search.push({ u: url(page) + (m ? `#${m[1]}` : ''), p: page.nav, h: m ? textOf(m[2]) : '', x: text });
    }
  }
  const payload = seal(Buffer.from(JSON.stringify({ title: `${title} · Plush planning`, html: frame(page, body, toc) }), 'utf8')).toString('base64');
  const out = path.join(dist, page.slug, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, shell(payload));
  count++;
}
fs.writeFileSync(path.join(dist, 'assets/search.bin'), seal(Buffer.from(JSON.stringify(search), 'utf8')));
fs.writeFileSync(path.join(dist, 'files/tracker.bin'), seal(fs.readFileSync(path.join(root, 'business/plush-tracker.xlsx'))));
fs.copyFileSync(path.join(here, 'src/styles.css'), path.join(dist, 'assets/styles.css'));
fs.copyFileSync(path.join(here, 'src/app.js'), path.join(dist, 'assets/app.js'));
fs.copyFileSync(path.join(here, 'node_modules/@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2'), path.join(dist, 'assets/fonts/fredoka.woff2'));
fs.copyFileSync(path.join(here, 'node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2'), path.join(dist, 'assets/fonts/nunito.woff2'));
fs.writeFileSync(path.join(dist, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
fs.writeFileSync(path.join(dist, '404.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Plush planning</title><link rel="stylesheet" href="/assets/styles.css?v=${assetV}"></head><body><div class="lock"><div class="lock-card"><h1><span class="wordmark">plush</span> planning</h1><p>Nothing is served at this address.</p><p><a class="pill pill-solid" href="/">Go to the start</a></p></div></div></body></html>\n`);
fs.writeFileSync(path.join(dist, 'vercel.json'), JSON.stringify({
  trailingSlash: true,
  headers: [{ source: '/(.*)', headers: [
    { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
    { key: 'Referrer-Policy', value: 'no-referrer' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
  ] }],
}, null, 2) + '\n');
// The link to the Vercel project lives in site/.vercel; dist is wiped on every build, so copy it in.
const linkFile = path.join(here, '.vercel/project.json');
if (fs.existsSync(linkFile)) { fs.mkdirSync(path.join(dist, '.vercel'), { recursive: true }); fs.copyFileSync(linkFile, path.join(dist, '.vercel/project.json')); }
fs.writeFileSync(path.join(dist, '.build-kind'), preview ? 'preview\n' : 'real\n');
console.log(`Built ${count} pages, ${search.length} search entries, into site/dist.`);
