// Checks ./dist after a build: every page unlocks with the passphrase, every link and anchor resolves,
// and nothing readable leaked outside the lock. Run: npm run check
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, 'dist');
const norm = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
// A trial build (npm run try) is locked with throwaway words and is checked with the same words.
const trial = process.env.PLUSH_PREVIEW_PASSPHRASE;
const pass = norm(trial || process.env.PLUSH_PASSPHRASE || fs.readFileSync(path.join(here, '.passphrase'), 'utf8'));
const lock = JSON.parse(fs.readFileSync(path.join(here, 'lock.json'), 'utf8'));
const { subtle } = globalThis.crypto;
// the same steps the browser takes
const material = await subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
const raw = new Uint8Array(await subtle.deriveBits({ name: 'PBKDF2', salt: Buffer.from(lock.salt, 'base64'), iterations: lock.iterations, hash: 'SHA-256' }, material, 256));
const key = await subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
const open = async (buf) => Buffer.from(await subtle.decrypt({ name: 'AES-GCM', iv: buf.subarray(0, 12) }, key, buf.subarray(12)));

const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); f.isDirectory() ? walk(p) : files.push(p); } })(dist);
const pages = new Map(); let problems = 0;
const say = (m) => { problems++; console.log('PROBLEM:', m); };
for (const f of files.filter((f) => f.endsWith('index.html'))) {
  const html = fs.readFileSync(f, 'utf8');
  const cfg = JSON.parse(html.match(/<script id="enc" type="application\/json">([\s\S]*?)<\/script>/)[1]);
  const page = JSON.parse((await open(Buffer.from(cfg.d, 'base64'))).toString('utf8'));
  const url = '/' + path.relative(dist, path.dirname(f)).split(path.sep).join('/') + (path.dirname(f) === dist ? '' : '/');
  pages.set(url === '/' ? '/' : url, page.html);
  // nothing from the plan may sit outside the lock
  const outside = html.replace(cfg.d, '');
  for (const w of ['KSh', 'customs', 'YesStyle', 'Knock', 'Sandy', 'payday', 'Valentine']) if (outside.includes(w)) say(`${url}: the word "${w}" is readable without the passphrase`);
}
for (const [url, html] of pages) {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  const data = html.match(/<script type="application\/json" id="dates">([\s\S]*?)<\/script>/);
  if (data) for (const d of JSON.parse(data[1])) hrefs.push(d.href);
  for (const h of hrefs) {
    if (/^(https?:|mailto:|data:)/.test(h)) continue;
    const [p, hash] = h.split('#');
    const target = p === '' ? url : p;
    if (!pages.has(target)) { say(`${url}: link to ${h} goes nowhere`); continue; }
    if (hash) {
      const tIds = p === '' ? ids : new Set([...pages.get(target).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
      if (!tIds.has(hash)) say(`${url}: no heading "#${hash}" on ${target}`);
    }
  }
}
const search = JSON.parse((await open(fs.readFileSync(path.join(dist, 'assets/search.bin')))).toString('utf8'));
const xlsx = await open(fs.readFileSync(path.join(dist, 'files/tracker.bin')));
if (xlsx.subarray(0, 2).toString() !== 'PK') say('the tracker did not come back as a spreadsheet');
if (!xlsx.equals(fs.readFileSync(path.join(here, '../business/plush-tracker.xlsx')))) say('the tracker in the site differs from business/plush-tracker.xlsx');
for (const f of files) if (/\.(md|xlsx|passphrase)$/.test(f) || (path.basename(f).startsWith('.') && path.basename(f) !== '.build-kind')) say(`a source or secret file is in dist: ${f}`);
const kind = fs.readFileSync(path.join(dist, '.build-kind'), 'utf8').trim();
if (trial && kind !== 'preview') say('PLUSH_PREVIEW_PASSPHRASE is set but dist holds a real build');
if (!trial && kind !== 'real') say('this is a trial build. Run npm run build before deploying');
const size = files.reduce((n, f) => n + fs.statSync(f).size, 0);
console.log(`${trial ? 'TRIAL BUILD. ' : ''}${pages.size} pages unlock, ${search.length} search entries, ${files.length} files, ${(size / 1024 / 1024).toFixed(1)} MB. ${problems ? problems + ' problem(s).' : 'No problems.'}`);
process.exit(problems ? 1 : 0);
