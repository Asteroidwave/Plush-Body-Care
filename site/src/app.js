// Unlocks the page with the shared passphrase, then wires up the menu, search, calendar and download.
(() => {
  const cfg = JSON.parse(document.getElementById('enc').textContent);
  const app = document.getElementById('app');
  const lock = document.getElementById('lock');
  const form = document.getElementById('lock-form');
  const msg = document.getElementById('lock-msg');
  const STORE = 'plush-key:' + cfg.s;
  let key = null;

  const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const toB64 = (u8) => { let s = ''; for (const b of u8) s += String.fromCharCode(b); return btoa(s); };
  const norm = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');

  async function rawKeyFrom(pass) {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(norm(pass)), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: fromB64(cfg.s), iterations: cfg.i, hash: 'SHA-256' }, material, 256);
    return new Uint8Array(bits);
  }
  const importKey = (raw) => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  async function open(k, bytes) {
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, k, bytes.slice(12)));
  }

  async function tryKey(raw) {
    const k = await importKey(raw);
    const page = JSON.parse(new TextDecoder().decode(await open(k, fromB64(cfg.d))));
    key = k;
    return page;
  }

  function show(page) {
    document.title = page.title;
    app.innerHTML = page.html;
    lock.hidden = true;
    document.body.classList.add('open');
    init();
    if (location.hash) {
      const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (t) t.scrollIntoView();
    }
  }

  async function start() {
    if (!window.crypto || !crypto.subtle) {
      lock.hidden = false;
      msg.textContent = 'This browser cannot unlock the page. Open it with https in a current browser.';
      return;
    }
    const saved = localStorage.getItem(STORE) || sessionStorage.getItem(STORE);
    if (saved) {
      try { show(await tryKey(fromB64(saved))); return; } catch (e) { localStorage.removeItem(STORE); sessionStorage.removeItem(STORE); }
    }
    lock.hidden = false;
    document.getElementById('pass').focus();
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    const input = document.getElementById('pass');
    btn.disabled = true; btn.textContent = 'Opening…'; msg.textContent = '';
    try {
      const raw = await rawKeyFrom(input.value);
      const page = await tryKey(raw);
      (document.getElementById('keep').checked ? localStorage : sessionStorage).setItem(STORE, toB64(raw));
      input.value = '';
      show(page);
    } catch (err) {
      msg.textContent = 'That is not the passphrase. Check the words and the spaces, then try again.';
      input.focus(); input.select();
    } finally {
      btn.disabled = false; btn.textContent = 'Open';
    }
  });

  // ------------------------------------------------------------ after unlocking
  function init() {
    // menu (phones)
    const toggle = app.querySelector('[data-nav-toggle]');
    const scrim = app.querySelector('[data-nav-close]');
    const setNav = (on) => {
      document.body.classList.toggle('nav-open', on);
      if (toggle) toggle.setAttribute('aria-expanded', String(on));
      if (scrim) scrim.hidden = !on;
    };
    if (toggle) toggle.addEventListener('click', () => setNav(!document.body.classList.contains('nav-open')));
    if (scrim) scrim.addEventListener('click', () => setNav(false));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
    app.querySelectorAll('.sidebar a').forEach((a) => a.addEventListener('click', () => setNav(false)));

    // lock this device
    const lockBtn = app.querySelector('[data-lock]');
    if (lockBtn) lockBtn.addEventListener('click', () => { localStorage.removeItem(STORE); sessionStorage.removeItem(STORE); location.reload(); });

    initSearch();
    initCalendar();
    initDownload();
  }

  // ------------------------------------------------------------ search
  function initSearch() {
    const f = app.querySelector('[data-search]');
    if (!f) return;
    const q = f.querySelector('input');
    const out = app.querySelector('#results');
    let index = null; let loading = null;
    const load = () => loading || (loading = fetch('/assets/search.bin')
      .then((r) => { if (!r.ok) throw new Error('search'); return r.arrayBuffer(); })
      .then((b) => open(key, new Uint8Array(b)))
      .then((u8) => { index = JSON.parse(new TextDecoder().decode(u8)); }));
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const run = () => {
      const terms = q.value.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
      if (!terms.length) { out.innerHTML = ''; return; }
      if (!index) { out.innerHTML = '<p class="results-note">Looking…</p>'; return; }
      const hits = [];
      for (const e of index) {
        const hay = (e.h + ' ' + e.x).toLowerCase();
        if (!terms.every((t) => hay.includes(t))) continue;
        const inHead = terms.some((t) => e.h.toLowerCase().includes(t));
        const at = Math.max(0, hay.indexOf(terms[0]) - e.h.length - 1);
        const snip = e.x.slice(Math.max(0, at - 50), at + 110);
        hits.push({ e, score: inHead ? 0 : 1, snip });
      }
      hits.sort((a, b) => a.score - b.score);
      if (!hits.length) { out.innerHTML = '<p class="results-note">Nothing found for that.</p>'; return; }
      out.innerHTML = `<p class="results-note">${hits.length} place${hits.length === 1 ? '' : 's'}</p><ul>` + hits.slice(0, 25).map(({ e, snip }) =>
        `<li><a href="${e.u}"><strong>${esc(e.p)}${e.h ? ' · ' + esc(e.h) : ''}</strong><span>…${esc(snip)}…</span></a></li>`).join('') + '</ul>';
      out.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('nav-open')));
    };
    q.addEventListener('focus', () => load().then(run).catch(() => { out.innerHTML = '<p class="results-note">Search could not load. Reload the page.</p>'; }));
    q.addEventListener('input', () => { load().then(run).catch(() => {}); run(); });
    f.addEventListener('submit', (e) => e.preventDefault());
  }

  // ------------------------------------------------------------ dates: "next up" on the home page, and the calendar page
  const dayOf = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const pad = (n) => String(n).padStart(2, '0');
  const isoOf = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KINDS = { payday: 'payday', selling: 'selling', stock: 'stock', decide: 'decide', season: 'the season' };
  const fmtDay = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  function initCalendar() {
    const data = app.querySelector('#dates');
    if (!data) return;
    const dates = JSON.parse(data.textContent);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const away = (d) => Math.round((d - today) / 86400000);
    const when = (n) => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : n > 0 ? 'in ' + n + ' days' : n === -1 ? 'yesterday' : -n + ' days ago');

    const next = app.querySelector('#next-up');
    if (next) {
      const upcoming = dates.filter((x) => away(dayOf(x.d)) >= 0).slice(0, 6);
      next.innerHTML = upcoming.length
        ? upcoming.map((x) => { const n = away(dayOf(x.d)); return '<li class="k-' + x.kind + (n === 0 ? ' is-today' : '') + '"><a href="' + x.href + '"><span class="when">' + when(n) + '</span><time datetime="' + x.d + '">' + fmtDay.format(dayOf(x.d)) + '</time><span class="what">' + escHtml(x.label) + '</span><span class="chip k-' + x.kind + '">' + KINDS[x.kind] + '</span></a></li>'; }).join('')
        : '<li class="k-decide"><a href="/quarter/"><span class="what">The quarter is over. Time to plan May to August.</span></a></li>';
    }
    const view = app.querySelector('[data-calendar]');
    if (view) bigCalendar(view, dates, today, away);
  }

  // The full-page calendar: one paper sheet a month. Going forward, the sheet lifts up and over the rings;
  // going back, the earlier sheet swings down over the top.
  function bigCalendar(view, dates, today, away) {
    const months = JSON.parse(app.querySelector('#cal-months').textContent);
    const stage = view.querySelector('.cal-stage');
    const sheet = view.querySelector('#sheet');
    const tabs = view.querySelector('.cal-tabs');
    const agenda = view.querySelector('#agenda');
    const agendaH = view.querySelector('#agenda-h');
    const live = view.querySelector('#cal-live');
    const prevBtn = view.querySelector('[data-cal-prev]');
    const nextBtn = view.querySelector('[data-cal-next]');
    const monthName = new Intl.DateTimeFormat('en-GB', { month: 'long' });
    const shortName = new Intl.DateTimeFormat('en-GB', { month: 'short' });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const byDay = new Map();
    for (const x of dates) { if (!byDay.has(x.d)) byDay.set(x.d, []); byDay.get(x.d).push(x); }
    const firstOf = (i) => dayOf(months[i].ym + '-01');

    let idx = months.findIndex((m) => m.ym === isoOf(today).slice(0, 7));
    if (idx < 0) idx = today < firstOf(0) ? 0 : months.length - 1;
    const todayIdx = idx;
    const hashed = months.findIndex((m) => '#' + m.ym === location.hash);
    if (hashed >= 0) idx = hashed;
    let busy = false;

    function sheetInner(i) {
      const first = firstOf(i); const y = first.getFullYear(); const m = first.getMonth();
      const offset = (first.getDay() + 6) % 7;               // weeks start on Monday
      const days = new Date(y, m + 1, 0).getDate();
      const rows = Math.ceil((offset + days) / 7);
      let cells = '';
      for (let c = 0; c < rows * 7; c++) {
        const d = c - offset + 1;
        if (d < 1 || d > days) { cells += '<div class="cell out" aria-hidden="true"></div>'; continue; }
        const key = months[i].ym + '-' + pad(d);
        const evs = byDay.get(key) || [];
        const n = away(new Date(y, m, d));
        const cls = ['cell'];
        if (n === 0) cls.push('is-today'); if (n < 0) cls.push('past'); if (c % 7 >= 5) cls.push('weekend');
        if (evs.some((e) => e.kind === 'payday')) cls.push('has-payday'); if (evs.length) cls.push('has-ev');
        cells += '<div class="' + cls.join(' ') + '"' + (evs.length ? ' data-day="' + key + '"' : '') + '><span class="num">' + d + (n === 0 ? ' <span class="today-tag">today</span>' : '') + '</span><div class="evs">'
          + evs.map((e) => '<a class="ev k-' + e.kind + '" href="' + e.href + '" title="' + escHtml(e.label) + '">' + escHtml(e.label) + '</a>').join('') + '</div></div>';
      }
      const count = dates.filter((x) => x.d.startsWith(months[i].ym)).length;
      return '<header class="sheet-head"><div><p class="sheet-year">' + y + '</p><h2 class="sheet-month">' + monthName.format(first) + '</h2></div><p class="sheet-menu">&ldquo;' + escHtml(months[i].menu) + '&rdquo;<span>' + count + ' date' + (count === 1 ? '' : 's') + '</span></p></header>'
        + '<div class="dow" aria-hidden="true">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => '<span>' + d + '</span>').join('') + '</div>'
        + '<div class="grid" style="grid-template-rows:repeat(' + rows + ',minmax(0,1fr))">' + cells + '</div>';
    }
    const paint = (el, i) => { el.className = 'sheet tone-' + months[i].tone; el.innerHTML = sheetInner(i); };

    function around() {
      const first = firstOf(idx);
      tabs.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
      prevBtn.disabled = idx === 0; nextBtn.disabled = idx === months.length - 1;
      const list = dates.filter((x) => x.d.startsWith(months[idx].ym));
      agendaH.textContent = monthName.format(first) + ' ' + first.getFullYear() + ', as a list';
      agenda.innerHTML = list.length ? list.map((x) => { const n = away(dayOf(x.d)); return '<li id="day-' + x.d + '" class="' + (n < 0 ? 'past' : '') + (n === 0 ? ' is-today' : '') + '"><a href="' + x.href + '"><time datetime="' + x.d + '">' + fmtDay.format(dayOf(x.d)) + '</time><span class="what">' + escHtml(x.label) + '</span><span class="chip k-' + x.kind + '">' + KINDS[x.kind] + '</span></a></li>'; }).join('')
        : '<li><a><span class="what">No dates this month.</span></a></li>';
      live.textContent = monthName.format(first) + ' ' + first.getFullYear();
      history.replaceState(null, '', '#' + months[idx].ym);
    }

    function go(to) {
      if (busy || to === idx || to < 0 || to >= months.length) return;
      const forward = to > idx;
      if (reduced.matches) { idx = to; paint(sheet, idx); around(); return; }
      busy = true;
      const page = document.createElement('div');
      page.setAttribute('aria-hidden', 'true');
      const done = () => { page.remove(); busy = false; };
      if (forward) {                       // the old sheet lifts away; the new one is already underneath
        page.className = sheet.className + ' flip flip-out';
        page.innerHTML = sheet.innerHTML;
        idx = to; paint(sheet, idx); around();
        page.addEventListener('animationend', done, { once: true });
      } else {                             // the earlier sheet swings down and lands on top
        page.className = 'sheet tone-' + months[to].tone + ' flip flip-in';
        page.innerHTML = sheetInner(to);
        page.addEventListener('animationend', () => { idx = to; paint(sheet, idx); around(); done(); }, { once: true });
      }
      stage.insertBefore(page, stage.querySelector('.cal-rings'));
      setTimeout(() => { if (page.isConnected) page.dispatchEvent(new Event('animationend')); }, 1200);   // never get stuck
    }

    tabs.innerHTML = months.map((m, i) => '<button type="button" class="cal-tab tone-' + m.tone + '" data-i="' + i + '" aria-pressed="false">' + shortName.format(firstOf(i)) + '</button>').join('');
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button[data-i]'); if (b) go(Number(b.dataset.i)); });
    prevBtn.addEventListener('click', () => go(idx - 1));
    nextBtn.addEventListener('click', () => go(idx + 1));
    view.querySelector('[data-cal-today]').addEventListener('click', () => go(todayIdx));
    const full = view.querySelector('[data-cal-full]');
    full.addEventListener('click', () => { const on = document.body.classList.toggle('cal-full'); full.setAttribute('aria-pressed', String(on)); full.textContent = on ? 'Show the menu' : 'Fill the screen'; });
    document.addEventListener('keydown', (e) => {
      if (!view.isConnected || e.target.closest('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(idx + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(idx - 1); }
    });
    let sx = 0; let sy = 0;
    stage.addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx; const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(idx + (dx < 0 ? 1 : -1));
      else if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx) * 1.5 && window.scrollY < 4 && dy < 0 && stage.getBoundingClientRect().bottom > window.innerHeight * 0.9) { /* a scroll, leave it */ }
    }, { passive: true });
    // On a phone the cells show dots; tapping a day shows its entries in the list below.
    stage.addEventListener('click', (e) => {
      const cell = e.target.closest('.cell[data-day]');
      if (!cell) return;
      const small = window.matchMedia('(max-width: 760px)').matches;
      if (e.target.closest('a.ev') && !small) return;
      e.preventDefault();
      const row = agenda.querySelector('#day-' + cell.dataset.day);
      if (!row) return;
      row.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'center' });
      agenda.querySelectorAll('.flash').forEach((x) => x.classList.remove('flash'));
      agenda.querySelectorAll('[id="day-' + cell.dataset.day + '"]').forEach((x) => x.classList.add('flash'));
    });

    window.addEventListener('hashchange', () => { const i = months.findIndex((m) => '#' + m.ym === location.hash); if (i >= 0) go(i); });

    paint(sheet, idx); around();
  }

  // ------------------------------------------------------------ the tracker download
  function initDownload() {
    app.querySelectorAll('[data-download]').forEach((btn) => btn.addEventListener('click', async () => {
      const status = app.querySelector('#dl-status');
      btn.disabled = true; if (status) status.textContent = 'Getting the file…';
      try {
        const r = await fetch(btn.dataset.download);
        if (!r.ok) throw new Error('download');
        const bytes = await open(key, new Uint8Array(await r.arrayBuffer()));
        const blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = btn.dataset.name || 'download';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 30000);
        if (status) status.textContent = 'Downloaded. Look in your downloads.';
      } catch (e) {
        if (status) status.textContent = 'The download did not work. Reload the page and try again.';
      } finally { btn.disabled = false; }
    }));
  }

  start();
})();
