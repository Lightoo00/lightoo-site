(() => {
  'use strict';

  const SITE = Object.assign(
    { owner: '', github: 'https://github.com', exclude: [], overrides: {}, showWithoutRelease: false, donate: null,
      theme: 'ocean', themes: ['ocean', 'light', 'sunset'] },
    window.SITE || {}
  );

  // ------------------------------------------------------------------ texts
  const STR = {
    ar: {
      tagline: 'مجاناً للجميع',
      sub: 'برامج وتطبيقات من Lightoo. أي برنامج جديد يُنشر على GitHub يظهر هنا تلقائياً مع آخر إصدار.',
      langBtn: 'English',
      skip: 'انتقل إلى التطبيقات',
      appsTitle: 'التطبيقات',
      search: 'ابحث عن تطبيق',
      loadingList: 'جارٍ تحميل التطبيقات…',
      emptyList: 'لا توجد تطبيقات منشورة بعد.',
      noMatch: 'لا توجد نتائج مطابقة.',
      errList: 'تعذر تحميل قائمة التطبيقات. تأكد من الاتصال وأعد المحاولة، أو افتح صفحة Lightoo على GitHub.',
      errRateList: 'وصل هذا الجهاز إلى حد طلبات GitHub مؤقتاً. جرّب بعد دقائق.',
      openGithub: 'صفحة Lightoo على GitHub',
      loading: 'جارٍ جلب آخر إصدار…',
      latest: 'آخر إصدار',
      released: 'تاريخ النشر',
      downloads: 'عدد التنزيلات',
      stale: 'تعذر التحديث الآن، هذا آخر إصدار محفوظ.',
      download: 'تنزيل',
      fits: 'مناسب لجهازك',
      whatsNew: 'ما الجديد في هذا الإصدار',
      verify: 'التحقق من الملف (SHA-256)',
      verifyHint: 'قارن هذه البصمة مع بصمة الملف الذي نزّلته قبل تثبيته.',
      copy: 'نسخ',
      copied: 'تم النسخ',
      allReleases: 'كل الإصدارات',
      project: 'صفحة المشروع على GitHub',
      website: 'الموقع الرسمي',
      close: 'إغلاق',
      retry: 'إعادة المحاولة',
      noAssets: 'لا توجد ملفات تنزيل في هذا الإصدار بعد.',
      errNet: 'تعذر جلب آخر إصدار. تأكد من الاتصال ثم أعد المحاولة، أو افتح صفحة الإصدارات مباشرة.',
      errRate: 'وصل هذا الجهاز إلى حد طلبات GitHub مؤقتاً. جرّب بعد دقائق، أو افتح صفحة الإصدارات مباشرة.',
      errNone: 'لم يُنشر أي إصدار لهذا التطبيق بعد.',
      supportTitle: 'ادعم Lightoo',
      supportNote: 'كل شيء هنا مجاني. التبرع اختياري ويساعد على استمرار التطوير.',
      donate: 'تبرع',
      showNum: 'اضغط لإظهار رقم البطاقة',
      hideNum: 'اضغط للإخفاء',
      notesTitle: 'قبل التثبيت',
      n1: 'أندرويد: افتح ملف APK واسمح بالتثبيت من هذا المصدر عندما يطلب الهاتف ذلك.',
      n2: 'ويندوز: قد تظهر شاشة SmartScreen لأن البرنامج جديد. قارن بصمة SHA-256 قبل التشغيل.',
      n3: 'الملفات تُحمَّل من github.com مباشرة. لا يمر أي ملف عبر هذا الموقع.',
      foot: 'جميع الحقوق محفوظة',
      all: 'الكل',
      themes: { ocean: 'محيط', light: 'فاتح', sunset: 'غروب' },
      plat: { android: 'أندرويد', windows: 'ويندوز', mac: 'macOS', linux: 'لينكس', other: 'ملف مضغوط' }
    },
    en: {
      tagline: 'Free for everyone',
      sub: 'Apps and tools by Lightoo. Any new program published on GitHub shows up here automatically with its latest release.',
      langBtn: 'العربية',
      skip: 'Skip to apps',
      appsTitle: 'Apps',
      search: 'Search apps',
      loadingList: 'Loading apps…',
      emptyList: 'No apps have been published yet.',
      noMatch: 'No matching apps.',
      errList: 'Couldn’t load the app list. Check your connection and try again, or open Lightoo on GitHub.',
      errRateList: 'This device hit GitHub’s request limit for now. Try again in a few minutes.',
      openGithub: 'Lightoo on GitHub',
      loading: 'Fetching the latest release…',
      latest: 'Latest version',
      released: 'Released',
      downloads: 'Downloads',
      stale: 'Couldn’t refresh right now. This is the last saved release.',
      download: 'Download',
      fits: 'Fits your device',
      whatsNew: 'What’s new in this version',
      verify: 'Verify the file (SHA-256)',
      verifyHint: 'Compare this fingerprint with the file you downloaded before installing it.',
      copy: 'Copy',
      copied: 'Copied',
      allReleases: 'All releases',
      project: 'Project page on GitHub',
      website: 'Official website',
      close: 'Close',
      retry: 'Try again',
      noAssets: 'This release has no download files yet.',
      errNet: 'Couldn’t fetch the latest release. Check your connection and try again, or open the releases page.',
      errRate: 'This device hit GitHub’s request limit for now. Try again in a few minutes, or open the releases page.',
      errNone: 'No release has been published for this app yet.',
      supportTitle: 'Support Lightoo',
      supportNote: 'Everything here is free. Donating is optional and keeps development going.',
      donate: 'Donate',
      showNum: 'Tap to show the card number',
      hideNum: 'Tap to hide',
      notesTitle: 'Before you install',
      n1: 'Android: open the APK and allow installs from this source when your phone asks.',
      n2: 'Windows: SmartScreen may warn because the app is new. Compare the SHA-256 fingerprint before running it.',
      n3: 'Files download from github.com directly. Nothing passes through this site.',
      foot: 'All rights reserved',
      all: 'All',
      themes: { ocean: 'Ocean', light: 'Light', sunset: 'Sunset' },
      plat: { android: 'Android', windows: 'Windows', mac: 'macOS', linux: 'Linux', other: 'Archive' }
    }
  };

  let lang = (() => {
    try { const v = localStorage.getItem('lt:lang'); if (v === 'ar' || v === 'en') return v; } catch (e) {}
    return (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
  })();
  const t = (k) => STR[lang][k];
  const L = (o) => (o && (o[lang] || o.en || o.ar)) || '';

  // ------------------------------------------------------------------ theme
  const THEME_BG = { ocean: '#06121f', light: '#f3f6fb', sunset: '#17101f' };
  let theme = (() => {
    let v = null;
    try { v = localStorage.getItem('lt:theme'); } catch (e) {}
    if (SITE.themes.includes(v)) return v;
    return SITE.themes.includes(SITE.theme) ? SITE.theme : SITE.themes[0];
  })();
  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', THEME_BG[theme] || '#06121f');
    const b = document.getElementById('theme');
    if (b) b.textContent = '◐ ' + (t('themes')[theme] || theme);
  }

  // ------------------------------------------------------------------ tiny DOM helper (no innerHTML anywhere)
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const c of kids.flat()) {
      if (c == null || c === false) continue;
      el.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return el;
  }

  // ------------------------------------------------------------------ platform helpers
  const ua = navigator.userAgent || '';
  const myPlat = /android/i.test(ua) ? 'android'
    : /iphone|ipad|ipod/i.test(ua) ? 'ios'
    : /windows/i.test(ua) ? 'windows'
    : /macintosh|mac os/i.test(ua) ? 'mac'
    : /linux|x11/i.test(ua) ? 'linux' : 'other';

  function platOf(name) {
    const n = name.toLowerCase();
    if (n.endsWith('.apk')) return 'android';
    if (n.endsWith('.exe') || n.endsWith('.msi')) return 'windows';
    if (n.endsWith('.dmg') || n.endsWith('.pkg')) return 'mac';
    if (n.endsWith('.appimage') || n.endsWith('.deb') || n.endsWith('.rpm')) return 'linux';
    if (n.endsWith('.zip') || n.endsWith('.7z')) return 'other';
    return null; // checksums, signatures, etc.
  }

  const SVGNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, v);
    return el;
  }
  // Small logos for Windows and Android; other platforms get a text label only.
  function platIcon(plat) {
    if (plat !== 'windows' && plat !== 'android') return null;
    const s = svg('svg', { viewBox: '0 0 24 24', class: 'ico ' + plat, 'aria-hidden': 'true', focusable: 'false' });
    if (plat === 'windows') {
      s.append(svg('path', { d: 'M3 5.4l7.6-1.1v7.2H3zM11.6 4.1L21 2.7v8.8h-9.4zM3 12.5h7.6v7.2L3 18.6zM11.6 12.5H21v8.8l-9.4-1.3z' }));
    } else {
      s.append(
        svg('path', { d: 'M6.2 10.5a5.8 5.8 0 0 1 11.6 0z' }),
        svg('path', { class: 'st', d: 'M8.6 4.4L7.4 2.4M15.4 4.4l1.2-2' }),
        svg('circle', { class: 'eye', cx: '9.6', cy: '8', r: '.75' }),
        svg('circle', { class: 'eye', cx: '14.4', cy: '8', r: '.75' }),
        svg('rect', { x: '6.2', y: '11.6', width: '11.6', height: '7.4', rx: '1.6' }),
        svg('rect', { x: '3.2', y: '11.6', width: '2', height: '5.6', rx: '1' }),
        svg('rect', { x: '18.8', y: '11.6', width: '2', height: '5.6', rx: '1' }),
        svg('rect', { x: '8.6', y: '18', width: '2.3', height: '3.6', rx: '1.1' }),
        svg('rect', { x: '13.1', y: '18', width: '2.3', height: '3.6', rx: '1.1' }));
    }
    return s;
  }
  // Platform of a release file. Archives (.zip/.7z) are guessed from the file name, then from GitHub topics.
  function assetPlat(a, app) {
    if (a.plat !== 'other') return a.plat;
    const n = a.name.toLowerCase();
    if (/mac|osx|darwin/.test(n)) return 'mac';
    if (/linux|ubuntu|debian/.test(n)) return 'linux';
    if (/android/.test(n)) return 'android';
    if (/win|portable|setup|x86|x64|msi/.test(n)) return 'windows';
    const known = ['android', 'windows', 'mac', 'linux'];
    const found = [...new Set((app.topics || []).map((x) => x.toLowerCase().replace('macos', 'mac')).filter((x) => known.includes(x)))];
    return found.length === 1 ? found[0] : 'other';
  }
  const PLAT_ORDER = ['android', 'windows', 'mac', 'linux', 'other'];
  function platsOf(app, rel) {
    const set = new Set(rel.assets.map((a) => assetPlat(a, app)));
    return PLAT_ORDER.filter((p) => set.has(p));
  }

  const fmtSize = (b) => (b / 1048576 >= 1 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
  const fmtDate = (iso) => {
    try {
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-US', { dateStyle: 'medium' }).format(new Date(iso));
    } catch (e) { return String(iso || '').slice(0, 10); }
  };

  // ------------------------------------------------------------------ GitHub (read-only, cached)
  const TTL = 10 * 60 * 1000;
  const NAME_RE = /^[A-Za-z0-9_.-]+$/;
  const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

  async function ghFetch(path) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch('https://api.github.com' + path, {
        headers: { Accept: 'application/vnd.github+json' }, signal: ctl.signal
      });
      if (r.status === 404) throw new Error('none');
      if (r.status === 403 || r.status === 429) throw new Error('rate');
      if (!r.ok) throw new Error('net');
      return await r.json();
    } catch (e) {
      throw new Error(e.message === 'none' || e.message === 'rate' ? e.message : 'net');
    } finally { clearTimeout(timer); }
  }
  const cget = (key) => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } };
  const cset = (key, d) => { try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch (e) {} };

  async function getRepos(force) {
    if (!NAME_RE.test(SITE.owner)) throw new Error('net');
    const key = 'lt:repos:' + SITE.owner;
    const c = cget(key);
    if (!force && c && Date.now() - c.t < TTL) return { list: c.d, stale: false };
    try {
      const arr = await ghFetch('/users/' + SITE.owner + '/repos?per_page=100&sort=pushed&type=owner');
      const ex = new Set(SITE.exclude.map((x) => String(x).toLowerCase()));
      const list = [];
      for (const r of arr) {
        if (r.fork || r.archived || r.private || !NAME_RE.test(r.name || '') || ex.has(r.name.toLowerCase())) continue;
        list.push({
          name: r.name, full: SITE.owner + '/' + r.name,
          desc: String(r.description || '').slice(0, 300),
          home: /^https:\/\//i.test(r.homepage || '') ? r.homepage : '',
          topics: Array.isArray(r.topics) ? r.topics.slice(0, 6).map(String) : []
        });
      }
      cset(key, list);
      return { list, stale: false };
    } catch (e) {
      if (c) return { list: c.d, stale: true };
      throw e;
    }
  }

  function slim(repo, d) {
    const assets = [];
    for (const a of d.assets || []) {
      try {
        const u = new URL(a.browser_download_url);
        // only accept real release files of this repo, served from github.com
        if (u.protocol !== 'https:' || u.hostname !== 'github.com' ||
            !u.pathname.startsWith('/' + repo + '/releases/download/')) continue;
        const plat = platOf(a.name || '');
        if (!plat) continue;
        assets.push({
          name: String(a.name), size: Number(a.size) || 0, url: u.href, plat,
          count: Number(a.download_count) || 0,
          sha: typeof a.digest === 'string' && /^sha256:[0-9a-f]{64}$/i.test(a.digest) ? a.digest.slice(7).toLowerCase() : ''
        });
      } catch (e) { /* skip bad asset */ }
    }
    return {
      tag: String(d.tag_name || ''), name: String(d.name || ''),
      body: String(d.body || '').slice(0, 4000),
      date: String(d.published_at || d.created_at || ''), assets
    };
  }

  async function getRelease(repo, force) {
    if (!REPO_RE.test(repo)) throw new Error('net');
    const key = 'lt:rel:' + repo;
    const c = cget(key);
    if (!force && c && Date.now() - c.t < TTL) return { rel: c.d, stale: false };
    try {
      const rel = slim(repo, await ghFetch('/repos/' + repo + '/releases/latest'));
      cset(key, rel);
      return { rel, stale: false };
    } catch (e) {
      if (c && e.message !== 'none') return { rel: c.d, stale: true };
      throw e;
    }
  }

  function versionOf(rel) {
    let m = rel.body.match(/^\s*Version:\s*([\w.+-]+)/mi);
    if (m) return m[1];
    m = rel.name.match(/\d+(?:\.\d+)+/);
    if (m) return m[0];
    m = rel.tag.match(/\d+(?:\.\d+)+/);
    return m ? m[0] : (rel.tag || rel.name);
  }

  function changesOf(rel) {
    const out = [];
    for (const raw of rel.body.split(/\r?\n/)) {
      const line = raw.trim();
      if (!line) continue;
      if (/^(\w+\s+)?versionCode\s*:/i.test(line) || /^Version\s*:/i.test(line)) continue;
      out.push(line);
      if (out.length >= 30) break;
    }
    return out;
  }

  // ------------------------------------------------------------------ app texts and icons
  function splitDesc(d) {
    if (!d) return '';
    const parts = d.split('|').map((s) => s.trim()).filter(Boolean);
    if (parts.length < 2) return parts[0] || '';
    const ar = parts.find((p) => /[\u0600-\u06FF]/.test(p));
    const en = parts.find((p) => !/[\u0600-\u06FF]/.test(p));
    return (lang === 'ar' ? (ar || en) : (en || ar)) || parts[0];
  }
  function textsOf(app) {
    const o = SITE.overrides[app.name] || {};
    return { name: o.name ? L(o.name) : app.name, desc: o.desc ? L(o.desc) : splitDesc(app.desc) };
  }
  function iconUrl(app) {
    const o = SITE.overrides[app.name];
    if (o && o.icon) return o.icon;
    return 'https://raw.githubusercontent.com/' + app.full + '/HEAD/icon.png';
  }
  const hash = (s) => { let x = 7; for (const ch of s) x = (x * 31 + ch.codePointAt(0)) >>> 0; return x; };

  function tile(app) {
    const el = h('span', { class: 'tile', text: (Array.from(textsOf(app).name)[0] || '?').toUpperCase() });
    const hue = 160 + (hash(app.name) % 110); // teal .. blue .. violet
    el.style.background = 'linear-gradient(135deg, hsl(' + hue + ' 62% 48%), hsl(' + ((hue + 30) % 360) + ' 62% 38%))';
    return el;
  }
  const imgEl = (url) => h('img', { src: url, alt: '', loading: 'lazy', decoding: 'async' });
  const iconState = new Map(); // url -> 'loading' | 'ok' | 'bad'
  function preload(url) {
    if (iconState.has(url)) return;
    iconState.set(url, 'loading');
    const im = new Image();
    im.onload = () => {
      iconState.set(url, 'ok');
      document.querySelectorAll('.th').forEach((el) => { if (el.dataset.u === url) el.replaceChildren(imgEl(url)); });
    };
    im.onerror = () => iconState.set(url, 'bad');
    im.src = url;
  }
  function thumb(app, big) {
    const url = iconUrl(app);
    const el = h('span', { class: 'th' + (big ? ' lg' : ''), 'data-u': url });
    if (iconState.get(url) === 'ok') el.append(imgEl(url));
    else { el.append(tile(app)); preload(url); }
    return el;
  }

  // ------------------------------------------------------------------ shared small widgets
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try {
      const ta = h('textarea', { 'aria-hidden': 'true' });
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      ta.value = text; document.body.append(ta); ta.select();
      const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  }
  function copyBtn(getText) {
    const b = h('button', { class: 'btn', type: 'button', text: t('copy') });
    b.addEventListener('click', async () => {
      if (await copyText(getText())) {
        b.textContent = t('copied');
        setTimeout(() => { b.textContent = t('copy'); }, 1600);
      }
    });
    return b;
  }

  function changesBlock(rel) {
    const lines = changesOf(rel);
    if (!lines.length) return null;
    const box = h('div', { class: 'changes' });
    let ul = null;
    for (const l of lines) {
      if (/^#{1,6}\s/.test(l)) { ul = null; box.append(h('p', { text: l.replace(/^#{1,6}\s*/, '') })); }
      else if (/^[-*•]\s+/.test(l)) {
        if (!ul) { ul = h('ul'); box.append(ul); }
        ul.append(h('li', { text: l.replace(/^[-*•]\s+/, '') }));
      } else { ul = null; box.append(h('p', { text: l })); }
    }
    return h('details', null, h('summary', { text: t('whatsNew') }), box);
  }
  function verifyBlock(rel) {
    const withSha = rel.assets.filter((a) => a.sha);
    if (!withSha.length) return null;
    return h('details', null,
      h('summary', { text: t('verify') }),
      h('div', null,
        h('p', { class: 'meta', text: t('verifyHint') }),
        withSha.map((a) => h('div', { class: 'hash' },
          h('span', { class: 'n', text: a.name }),
          h('span', { class: 'mono', text: a.sha }),
          copyBtn(() => a.sha)))));
  }
  function downloadsBlock(rel, app) {
    if (!rel.assets.length) return h('p', { class: 'state', text: t('noAssets') });
    const items = rel.assets.map((a) => ({ a, p: assetPlat(a, app) }));
    items.sort((x, y) => (y.p === myPlat) - (x.p === myPlat));
    const hasMine = items.some((x) => x.p === myPlat);
    return h('div', { class: 'downloads' }, items.map(({ a, p }, i) => {
      const mine = hasMine ? p === myPlat : i === 0;
      return h('a', { class: 'dl' + (mine ? ' primary' : ''), href: a.url, rel: 'noopener noreferrer' },
        h('strong', null, platIcon(p), t('download') + ' ' + t('plat')[p]),
        p === myPlat ? h('span', { class: 'fit', text: t('fits') }) : null,
        h('small', { text: a.name + '  (' + fmtSize(a.size) + ')' }));
    }));
  }

  // ------------------------------------------------------------------ state
  let apps = [];            // list from GitHub
  const state = {};         // name -> {status: loading|ok|none|error|rate, rel, stale}
  const els = new Map();    // name -> card element (rebuilt when its state or the language changes)
  let current = null;       // app shown in the dialog
  let pushed = false;       // did we push a history entry when opening the dialog?
  let query = '';
  let platFilter = 'all';
  let listStatus = 'loading'; // loading | ok | error | rate

  const gridEl = document.getElementById('grid');
  const stateEl = document.getElementById('cat-state');
  const searchEl = document.getElementById('q');
  const filtersEl = document.getElementById('filters');
  const dlg = document.getElementById('dlg');

  const resolved = (a) => { const s = state[a.name]; return s && s.status !== 'loading'; };
  const visible = (a) => {
    const s = state[a.name];
    if (!s || s.status === 'loading') return false;
    if (s.status === 'none') return SITE.showWithoutRelease;
    return true;
  };

  // ------------------------------------------------------------------ catalog
  function buildCard(app) {
    const tx = textsOf(app);
    const s = state[app.name] || {};
    const foot = h('span', { class: 'foot' });
    if (s.status === 'ok') {
      foot.append(h('span', { class: 'pill ver', text: versionOf(s.rel) }));
      for (const p of platsOf(app, s.rel)) foot.append(h('span', { class: 'pill plat' }, platIcon(p), t('plat')[p]));
    }
    return h('button', { class: 'card', type: 'button', onclick: () => openApp(app, true) },
      h('span', { class: 'top' }, thumb(app, false), h('span', { class: 'name', text: tx.name })),
      h('span', { class: 'desc', text: tx.desc }),
      foot);
  }

  function matches(app) {
    if (platFilter !== 'all') {
      const s = state[app.name];
      if (!s || s.status !== 'ok' || !platsOf(app, s.rel).includes(platFilter)) return false;
    }
    if (!query) return true;
    const tx = textsOf(app);
    return (tx.name + ' ' + tx.desc + ' ' + app.name + ' ' + app.topics.join(' ')).toLowerCase().includes(query);
  }

  function renderFilters() {
    const present = new Set();
    for (const a of apps) {
      const s = state[a.name];
      if (visible(a) && s && s.status === 'ok') platsOf(a, s.rel).forEach((p) => present.add(p));
    }
    if (platFilter !== 'all' && !present.has(platFilter)) platFilter = 'all';
    const list = PLAT_ORDER.filter((p) => present.has(p));
    filtersEl.hidden = list.length < 2;
    if (list.length < 2) { filtersEl.replaceChildren(); return; }
    const mk = (key, label, icon) => h('button', {
      class: 'fchip', type: 'button', 'aria-pressed': String(platFilter === key),
      onclick: () => { platFilter = key; renderGrid(); }
    }, icon, label);
    filtersEl.replaceChildren(mk('all', t('all'), null), ...list.map((p) => mk(p, t('plat')[p], platIcon(p))));
  }

  function renderGrid() {
    renderFilters();
    const shown = [];
    for (const a of apps) {
      if (!visible(a) || !matches(a)) continue;
      if (!els.has(a.name)) els.set(a.name, buildCard(a));
      shown.push(els.get(a.name));
    }
    gridEl.replaceChildren(...shown);
    gridEl.setAttribute('aria-busy', apps.some((a) => !resolved(a)) ? 'true' : 'false');

    const pending = apps.some((a) => !resolved(a));
    const anyVisible = apps.some(visible);
    let msg = '';
    if (listStatus === 'loading') msg = t('loadingList');
    else if (listStatus === 'error' || listStatus === 'rate') msg = '';
    else if (!shown.length) msg = pending ? t('loadingList') : (anyVisible ? t('noMatch') : t('emptyList'));
    stateEl.className = 'state';
    stateEl.textContent = msg;
    searchEl.hidden = apps.filter(visible).length <= 6;
  }

  function renderListError() {
    stateEl.className = 'state err';
    stateEl.replaceChildren(
      h('span', { text: listStatus === 'rate' ? t('errRateList') : t('errList') + ' ' }),
      h('button', { class: 'btn', type: 'button', text: t('retry'), onclick: () => init(true) }),
      ' ',
      h('a', { href: SITE.github, rel: 'noopener noreferrer', text: t('openGithub') }));
  }

  async function loadRel(app, force) {
    state[app.name] = { status: 'loading' };
    els.delete(app.name);
    if (current === app) renderDialog();
    try {
      const { rel, stale } = await getRelease(app.full, force);
      state[app.name] = { status: 'ok', rel, stale };
    } catch (e) {
      state[app.name] = { status: e.message === 'none' ? 'none' : e.message === 'rate' ? 'rate' : 'error' };
    }
    els.delete(app.name);
    renderGrid();
    if (current === app) renderDialog();
  }

  async function backgroundCheck(list) {
    const queue = list.slice(0, 40);
    let i = 0, stop = false;
    async function worker() {
      while (!stop) {
        const app = queue[i++];
        if (!app) return;
        if (state[app.name]) continue;
        await loadRel(app, false);
        if (state[app.name].status === 'rate') stop = true;
      }
    }
    await Promise.all([worker(), worker(), worker()]);
    // anything not checked (limit reached) stays visible without a version badge
    for (const app of list) {
      if (!state[app.name]) { state[app.name] = { status: 'error' }; els.delete(app.name); }
    }
    renderGrid();
  }

  async function init(force) {
    listStatus = 'loading';
    stateEl.className = 'state';
    renderGrid();
    try {
      const { list } = await getRepos(force);
      apps = list;
      listStatus = 'ok';
      for (const k of Object.keys(state)) delete state[k];
      els.clear();
      renderGrid();
      onHash();
      await backgroundCheck(apps);
    } catch (e) {
      listStatus = e.message === 'rate' ? 'rate' : 'error';
      apps = [];
      renderGrid();
      renderListError();
    }
  }

  // ------------------------------------------------------------------ dialog
  function renderDialog() {
    const app = current;
    if (!app) return;
    const tx = textsOf(app);
    const s = state[app.name] || { status: 'loading' };
    const releasesUrl = 'https://github.com/' + app.full + '/releases';

    const body = [];
    if (s.status === 'loading') body.push(h('p', { class: 'state', text: t('loading') }));
    else if (s.status === 'ok') {
      const rel = s.rel;
      const total = rel.assets.reduce((n, a) => n + a.count, 0);
      body.push(
        h('p', { class: 'ver' }, t('latest') + ' ', h('strong', { text: versionOf(rel) })),
        h('p', { class: 'meta' },
          rel.date ? h('span', { class: 'm', text: t('released') + ': ' + fmtDate(rel.date) }) : null,
          total > 0 ? h('span', { class: 'm', text: t('downloads') + ': ' + total.toLocaleString('en-US') }) : null,
          s.stale ? h('span', { class: 'm stale', text: t('stale') }) : null),
        downloadsBlock(rel, app), changesBlock(rel), verifyBlock(rel));
    } else {
      const msg = s.status === 'rate' ? t('errRate') : s.status === 'none' ? t('errNone') : t('errNet');
      body.push(
        h('p', { class: 'state err', role: 'alert', text: msg }),
        s.status === 'none' ? null : h('div', { class: 'row' },
          h('button', { class: 'btn', type: 'button', text: t('retry'), onclick: () => loadRel(app, true) })));
    }

    const links = h('div', { class: 'links' },
      h('a', { href: 'https://github.com/' + app.full, rel: 'noopener noreferrer', text: t('project') }),
      h('a', { href: releasesUrl, rel: 'noopener noreferrer', text: t('allReleases') }),
      app.home ? h('a', { href: app.home, rel: 'noopener noreferrer', text: t('website') }) : null);

    dlg.replaceChildren(h('div', { class: 'sheet' },
      h('div', { class: 'sheet-head' },
        thumb(app, true),
        h('div', { class: 't' }, h('h2', { id: 'dlg-title', text: tx.name }), tx.desc ? h('p', { text: tx.desc }) : null),
        h('button', { class: 'x', type: 'button', 'aria-label': t('close'), text: '✕', onclick: () => dlg.close() })),
      app.topics.length ? h('div', { class: 'chips' }, app.topics.map((x) => h('span', { class: 'pill', text: x }))) : null,
      body, links));
  }

  function openApp(app, fromClick) {
    current = app;
    renderDialog();
    if (!dlg.open) dlg.showModal();
    if (fromClick) {
      const want = '#' + encodeURIComponent(app.name);
      if (location.hash !== want) { location.hash = want; pushed = true; }
    }
    const s = state[app.name];
    if (!s || s.status === 'error' || s.status === 'rate') loadRel(app, false);
  }

  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => {
    current = null;
    if (pushed) { pushed = false; history.back(); }
    else if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  });

  function onHash() {
    let name = '';
    try { name = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    if (!name) { if (dlg.open) { pushed = false; dlg.close(); } return; }
    const app = apps.find((a) => a.name.toLowerCase() === name.toLowerCase());
    if (app && current !== app) openApp(app, false);
  }
  window.addEventListener('hashchange', onHash);

  // ------------------------------------------------------------------ static parts
  function drawSupport() {
    const box = document.getElementById('support');
    box.replaceChildren();
    const d = SITE.donate;
    if (!d || !d.value) return;
    const reveal = h('div', { class: 'reveal', hidden: true },
      h('span', { class: 'n meta', text: d.title }),
      h('span', { class: 'mono num', text: d.value }),
      copyBtn(() => d.value.replace(/\s+/g, '')));
    const hint = h('span', { class: 'meta', text: t('showNum') });
    const tg = h('button', { class: 'tg', type: 'button', 'aria-expanded': 'false' },
      h('span', null, h('span', { text: t('donate') }), h('br'), hint), h('span', { 'aria-hidden': 'true', text: '▾' }));
    tg.addEventListener('click', () => {
      const open = reveal.hidden;
      reveal.hidden = !open;
      tg.setAttribute('aria-expanded', String(open));
      hint.textContent = open ? t('hideNum') : t('showNum');
      tg.lastChild.textContent = open ? '▴' : '▾';
    });
    box.append(h('h2', { text: t('supportTitle') }), h('p', { text: t('supportNote') }),
      h('div', { class: 'donate' }, tg, reveal));
  }

  function drawStatic() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('tagline').textContent = t('tagline');
    document.getElementById('sub').textContent = t('sub');
    document.getElementById('lang').textContent = t('langBtn');
    document.getElementById('skip').textContent = t('skip');
    applyTheme();
    document.getElementById('apps-title').textContent = t('appsTitle');
    searchEl.placeholder = t('search');
    searchEl.setAttribute('aria-label', t('search'));
    document.getElementById('notes').replaceChildren(
      h('h2', { text: t('notesTitle') }),
      h('ul', null, h('li', { text: t('n1') }), h('li', { text: t('n2') }), h('li', { text: t('n3') })));
    document.getElementById('foot').replaceChildren(
      h('span', { text: '© ' + new Date().getFullYear() + ' LIGHTOO. ' + t('foot') }),
      h('a', { href: SITE.github || 'https://github.com', rel: 'noopener noreferrer', text: 'GitHub' }));
    drawSupport();
  }

  document.getElementById('lang').addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('lt:lang', lang); } catch (e) {}
    drawStatic();
    els.clear();
    renderGrid();
    if (listStatus === 'error' || listStatus === 'rate') renderListError();
    if (current) renderDialog();
  });
  document.getElementById('theme').addEventListener('click', () => {
    theme = SITE.themes[(SITE.themes.indexOf(theme) + 1) % SITE.themes.length];
    try { localStorage.setItem('lt:theme', theme); } catch (e) {}
    applyTheme();
  });
  searchEl.addEventListener('input', () => { query = searchEl.value.trim().toLowerCase(); renderGrid(); });

  drawStatic();
  init(false);
})();
