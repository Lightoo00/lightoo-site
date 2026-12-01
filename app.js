(() => {
  'use strict';

  const SITE = window.SITE || { apps: [], github: 'https://github.com' };

  // ------------------------------------------------------------------ texts
  const STR = {
    ar: {
      tagline: 'مجاناً للجميع',
      sub: 'تطبيقات وبرامج من Lightoo. كل تنزيل يأتي مباشرة من آخر إصدار منشور على GitHub.',
      langBtn: 'English',
      skip: 'انتقل إلى التطبيقات',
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
      allReleases: 'كل الإصدارات على GitHub',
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
      plat: { android: 'أندرويد', windows: 'ويندوز', mac: 'macOS', linux: 'لينكس', other: 'ملف مضغوط' }
    },
    en: {
      tagline: 'Free for everyone',
      sub: 'Apps and tools by Lightoo. Every download comes straight from the latest release on GitHub.',
      langBtn: 'العربية',
      skip: 'Skip to apps',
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
      allReleases: 'All releases on GitHub',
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
      plat: { android: 'Android', windows: 'Windows', mac: 'macOS', linux: 'Linux', other: 'Archive' }
    }
  };

  let lang = (() => {
    try { const v = localStorage.getItem('lt:lang'); if (v === 'ar' || v === 'en') return v; } catch (e) {}
    return (navigator.language || '').toLowerCase().startsWith('ar') ? 'ar' : 'en';
  })();
  const t = (k) => STR[lang][k];
  const L = (o) => (o && (o[lang] || o.en || o.ar)) || '';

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

  const fmtSize = (b) => (b / 1048576 >= 1 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
  const fmtDate = (iso) => {
    try {
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-US', { dateStyle: 'medium' }).format(new Date(iso));
    } catch (e) { return String(iso || '').slice(0, 10); }
  };

  // ------------------------------------------------------------------ GitHub (read-only, cached)
  const TTL = 10 * 60 * 1000;
  const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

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
    if (!REPO_RE.test(repo)) throw new Error('config');
    const key = 'lt:rel:' + repo;
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
    if (!force && cached && Date.now() - cached.t < TTL) return { rel: cached.d, stale: false };
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 12000);
      const r = await fetch('https://api.github.com/repos/' + repo + '/releases/latest', {
        headers: { Accept: 'application/vnd.github+json' }, signal: ctl.signal
      });
      clearTimeout(timer);
      if (r.status === 404) throw new Error('none');
      if (r.status === 403 || r.status === 429) throw new Error('rate');
      if (!r.ok) throw new Error('net');
      const rel = slim(repo, await r.json());
      try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d: rel })); } catch (e) {}
      return { rel, stale: false };
    } catch (e) {
      if (cached && e.message !== 'none') return { rel: cached.d, stale: true };
      throw e;
    }
  }

  function versionOf(rel) {
    let m = rel.body.match(/^\s*Version:\s*([\w.+-]+)/mi);
    if (m) return m[1];
    m = rel.name.match(/\d+(?:\.\d+)+/);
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

  // ------------------------------------------------------------------ rendering
  const state = {}; // app.id -> {status, rel, stale, error}
  const cards = new Map();
  const appsEl = document.getElementById('apps');

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
    try {
      const ta = h('textarea', { 'aria-hidden': 'true', style: 'position:fixed;opacity:0' });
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

  function downloadsBlock(rel) {
    if (!rel.assets.length) return h('p', { class: 'state', text: t('noAssets') });
    const list = rel.assets.slice().sort((a, b) => (b.plat === myPlat) - (a.plat === myPlat));
    const hasMine = list.some((a) => a.plat === myPlat);
    return h('div', { class: 'downloads' }, list.map((a, i) => {
      const mine = hasMine ? a.plat === myPlat : i === 0;
      return h('a', { class: 'dl' + (mine ? ' primary' : ''), href: a.url, rel: 'noopener noreferrer' },
        h('strong', { text: t('download') + ' ' + t('plat')[a.plat] }),
        a.plat === myPlat ? h('span', { class: 'fit', text: t('fits') }) : null,
        h('small', { text: a.name + '  (' + fmtSize(a.size) + ')' }));
    }));
  }

  function releaseBlocks(app, st) {
    const rel = st.rel;
    const total = rel.assets.reduce((s, a) => s + a.count, 0);
    return [
      h('p', { class: 'ver' }, t('latest') + ' ', h('strong', { text: versionOf(rel) })),
      h('p', { class: 'meta' },
        rel.date ? h('span', { class: 'm', text: t('released') + ': ' + fmtDate(rel.date) }) : null,
        total > 0 ? h('span', { class: 'm', text: t('downloads') + ': ' + total.toLocaleString('en-US') }) : null,
        st.stale ? h('span', { class: 'm stale', text: t('stale') }) : null),
      downloadsBlock(rel),
      changesBlock(rel),
      verifyBlock(rel),
      h('div', { class: 'links' },
        h('a', { href: 'https://github.com/' + app.repo + '/releases', rel: 'noopener noreferrer', text: t('allReleases') }))
    ];
  }

  function errorBlock(app, code) {
    const msg = code === 'rate' ? t('errRate') : code === 'none' ? t('errNone') : t('errNet');
    return [
      h('p', { class: 'state err', role: 'alert', text: msg }),
      h('div', { class: 'row' },
        code === 'none' ? null : h('button', { class: 'btn', type: 'button', text: t('retry'), onclick: () => load(app, true) }),
        h('a', { href: 'https://github.com/' + app.repo + '/releases', rel: 'noopener noreferrer', text: t('allReleases') }))
    ];
  }

  function buildCard(app) {
    const st = state[app.id];
    const body = h('div', { class: 'app-body' });
    if (st.status === 'loading') body.append(h('p', { class: 'state', text: t('loading') }));
    else if (st.status === 'error') body.append(...errorBlock(app, st.error));
    else body.append(...releaseBlocks(app, st));
    return h('article', { class: 'app', 'aria-busy': st.status === 'loading' ? 'true' : null },
      h('div', { class: 'app-head' },
        h('img', { class: 'icon', src: app.icon, alt: '', width: 72, height: 72 }),
        h('div', { class: 'app-title' }, h('h2', { text: L(app.name) }), h('p', { text: L(app.desc) }))),
      body);
  }

  function drawApp(app) {
    const el = buildCard(app);
    const old = cards.get(app.id);
    if (old) old.replaceWith(el); else appsEl.append(el);
    cards.set(app.id, el);
  }

  async function load(app, force) {
    state[app.id] = { status: 'loading' };
    drawApp(app);
    try {
      const { rel, stale } = await getRelease(app.repo, force);
      state[app.id] = { status: 'ok', rel, stale };
    } catch (e) {
      state[app.id] = { status: 'error', error: e.message };
    }
    drawApp(app);
  }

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
    for (const app of SITE.apps) if (state[app.id]) drawApp(app);
  });

  drawStatic();
  for (const app of SITE.apps) load(app, false);
})();
