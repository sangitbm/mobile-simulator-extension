/*
 * Mobile Simulator – emulation helper.
 * Runs in the page's MAIN world, but ONLY inside a frame that is a direct child of
 * one of this extension's pages (the simulator). In every other frame it exits at once.
 */
(() => {
  'use strict';

  /* ================= Media-query rewriting (pure, unit-tested) ================= */
  const YES = '(min-width:0px)';
  const NO = '(min-width:99999px)';
  const FEATURE_HINT = /prefers-color-scheme|prefers-reduced-motion|hover|pointer|pixel-ratio|resolution|device-(width|height)/i;

  const cmp = (kind, actual, target) =>
    kind === 'min-' ? actual >= target - 1e-9 : kind === 'max-' ? actual <= target + 1e-9 : Math.abs(actual - target) < 1e-6;

  function parseNum(v) {
    v = String(v).trim();
    if (v.indexOf('/') > 0) { const p = v.split('/'); const a = parseFloat(p[0]), b = parseFloat(p[1]); return b ? a / b : NaN; }
    return parseFloat(v);
  }
  function lenPx(v) {
    const m = /^(-?[\d.]+)(px|em|rem)?$/.exec(String(v).trim());
    return m ? parseFloat(m[1]) * (m[2] && m[2] !== 'px' ? 16 : 1) : NaN;
  }
  function resDppx(v) {
    const m = /^([\d.]+)\s*(dppx|x|dpi|dpcm)$/.exec(String(v).trim());
    if (!m) return NaN;
    const n = parseFloat(m[1]);
    return m[2] === 'dpi' ? n / 96 : m[2] === 'dpcm' ? (n * 2.54) / 96 : n;
  }

  // returns true / false when the feature is emulated, undefined to leave it alone
  function evalFeature(name, val, c) {
    name = name.replace(/^-(webkit|moz)-/, '');
    let m;
    if (name === 'prefers-color-scheme') return c.dark === 'dark' || c.dark === 'light' ? val === c.dark : undefined;
    if (name === 'prefers-reduced-motion') return c.reduceMotion ? val === 'reduce' || val === '' : undefined;
    if (name === 'hover' || name === 'any-hover') return c.touch ? val === 'none' : undefined;
    if (name === 'pointer' || name === 'any-pointer') return c.touch ? (val === '' ? true : val === 'coarse') : undefined;
    if ((m = /^(min-|max-)?device-pixel-ratio$/.exec(name))) {
      if (!c.dpr) return undefined;
      const t = parseNum(val);
      return isNaN(t) ? undefined : cmp(m[1] || '', c.dpr, t);
    }
    if ((m = /^(min-|max-)?resolution$/.exec(name))) {
      if (!c.dpr) return undefined;
      const t = resDppx(val);
      return isNaN(t) ? undefined : cmp(m[1] || '', c.dpr, t);
    }
    if ((m = /^(min-|max-)?device-(width|height)$/.exec(name))) {
      const a = m[2] === 'width' ? c.sw : c.sh;
      if (!a) return undefined;
      const t = lenPx(val);
      return isNaN(t) ? undefined : cmp(m[1] || '', a, t);
    }
    return undefined;
  }

  function rewriteQuery(q, c) {
    if (!c) return q;
    return String(q).replace(/\(\s*([a-z-]+)\s*(?::\s*([^()]*?))?\s*\)/gi, (m, name, val) => {
      const r = evalFeature(name.toLowerCase(), val == null ? '' : val.trim().toLowerCase(), c);
      return r === undefined ? m : r ? YES : NO;
    });
  }

  const T = typeof __MOBSIM_TEST__ !== 'undefined' ? __MOBSIM_TEST__ : null;
  if (T) T.rewriteQuery = rewriteQuery;
  if (T && !T.force) return;

  /* ================= Only run inside the simulator ================= */
  let PARENT;
  if (T && T.force) PARENT = T.parentOrigin || '*';
  else {
    if (window === window.top) return;
    const ao = location.ancestorOrigins;
    if (!ao || ao.length !== 1 || ao[0].indexOf('chrome-extension://') !== 0) return;
    PARENT = ao[0];
  }
  if (window.__mobsimLoaded) return;
  try { Object.defineProperty(window, '__mobsimLoaded', { value: true }); } catch (e) {}

  let cfg = null;
  try {
    if (window.name && window.name.indexOf('mobsim:') === 0) cfg = JSON.parse(window.name.slice(7));
  } catch (e) {}

  const send = (type, data) => {
    try { window.parent.postMessage(Object.assign({ __mobsim: 1, type }, data), PARENT); } catch (e) {}
  };

  /* ================= navigator / screen / DPR overrides ================= */
  const NATIVE = {};
  function getter(proto, prop, fn) {
    if (!proto) return;
    const d = Object.getOwnPropertyDescriptor(proto, prop);
    if (!d || !d.get) return;
    Object.defineProperty(proto, prop, {
      configurable: true,
      enumerable: d.enumerable,
      get: function () {
        let v = NATIVE;
        try { if (cfg) v = fn(cfg, this); } catch (e) { v = NATIVE; }
        return v === NATIVE ? d.get.call(this) : v;
      },
    });
  }

  const isApple = (u) => /iPhone|iPad/.test(u);
  let langCache = null, uadCache = null;
  const fakeUAData = (c) => {
    if (uadCache && uadCache.ua === c.ua && uadCache.mobile === c.mobile) return uadCache.v;
    const plat = /Android/.test(c.ua) ? 'Android' : /Windows/.test(c.ua) ? 'Windows' : /Macintosh/.test(c.ua) ? 'macOS' : 'Linux';
    const brands = [{ brand: 'Chromium', version: '130' }, { brand: 'Google Chrome', version: '130' }, { brand: 'Not?A_Brand', version: '99' }];
    const v = {
      brands, mobile: !!c.mobile, platform: plat,
      getHighEntropyValues: (hints) => Promise.resolve({ brands, mobile: !!c.mobile, platform: plat, platformVersion: '14.0.0', architecture: '', model: '', uaFullVersion: '130.0.0.0' }),
      toJSON: () => ({ brands, mobile: !!c.mobile, platform: plat }),
    };
    uadCache = { ua: c.ua, mobile: c.mobile, v };
    return v;
  };

  if (typeof Navigator !== 'undefined') {
    const N = Navigator.prototype;
    getter(N, 'userAgent', (c) => c.ua || NATIVE);
    getter(N, 'appVersion', (c) => (c.ua ? c.ua.replace(/^Mozilla\//, '') : NATIVE));
    getter(N, 'platform', (c) => c.platform || NATIVE);
    getter(N, 'vendor', (c) => (c.ua ? (isApple(c.ua) ? 'Apple Computer, Inc.' : 'Google Inc.') : NATIVE));
    getter(N, 'maxTouchPoints', (c) => (c.touch ? 5 : NATIVE));
    getter(N, 'language', (c) => c.lang || NATIVE);
    getter(N, 'languages', (c) => {
      if (!c.lang) return NATIVE;
      if (!langCache || langCache.k !== c.lang) langCache = { k: c.lang, v: Object.freeze([c.lang, c.lang.split('-')[0]]) };
      return langCache.v;
    });
    getter(N, 'userAgentData', (c) => (!c.ua ? NATIVE : isApple(c.ua) || (/Safari/.test(c.ua) && !/Chrome|Android/.test(c.ua)) ? undefined : fakeUAData(c)));
  }
  if (typeof Screen !== 'undefined') {
    getter(Screen.prototype, 'width', (c) => c.sw || NATIVE);
    getter(Screen.prototype, 'height', (c) => c.sh || NATIVE);
    getter(Screen.prototype, 'availWidth', (c) => c.sw || NATIVE);
    getter(Screen.prototype, 'availHeight', (c) => c.sh || NATIVE);
  }
  if (typeof ScreenOrientation !== 'undefined') {
    getter(ScreenOrientation.prototype, 'type', (c) => (c.ori ? c.ori + '-primary' : NATIVE));
    getter(ScreenOrientation.prototype, 'angle', (c) => (c.ori ? (c.ori === 'landscape' ? 90 : 0) : NATIVE));
  }
  const dprDesc = Object.getOwnPropertyDescriptor(window, 'devicePixelRatio');
  if (dprDesc && dprDesc.get) {
    Object.defineProperty(window, 'devicePixelRatio', {
      configurable: true, enumerable: dprDesc.enumerable,
      get: () => (cfg && cfg.dpr ? cfg.dpr : dprDesc.get.call(window)),
    });
  }

  /* ================= Geolocation ================= */
  if (typeof Geolocation !== 'undefined') {
    const G = Geolocation.prototype;
    const nGet = G.getCurrentPosition, nWatch = G.watchPosition, nClear = G.clearWatch;
    const pos = (g) => ({ coords: { latitude: g.lat, longitude: g.lng, accuracy: g.acc || 25, altitude: null, altitudeAccuracy: null, heading: null, speed: null }, timestamp: Date.now() });
    const denied = () => ({ code: 1, message: 'User denied Geolocation', PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3 });
    const timers = {}; let wid = 1000;
    G.getCurrentPosition = function (ok, err, opts) {
      if (!cfg || !cfg.geo) return nGet.call(this, ok, err, opts);
      setTimeout(() => { if (cfg && cfg.geo === 'denied') err && err(denied()); else if (cfg && cfg.geo) ok && ok(pos(cfg.geo)); }, 120);
    };
    G.watchPosition = function (ok, err, opts) {
      if (!cfg || !cfg.geo) return nWatch.call(this, ok, err, opts);
      const id = ++wid;
      const tick = () => { if (!cfg || !cfg.geo) return; cfg.geo === 'denied' ? err && err(denied()) : ok && ok(pos(cfg.geo)); };
      setTimeout(tick, 120);
      timers[id] = setInterval(tick, 4000);
      return id;
    };
    G.clearWatch = function (id) {
      if (timers[id]) { clearInterval(timers[id]); delete timers[id]; return; }
      return nClear.call(this, id);
    };
    try {
      const perms = navigator.permissions;
      if (perms && perms.query) {
        const nq = perms.query.bind(perms);
        perms.query = (d) => {
          if (cfg && cfg.geo && d && d.name === 'geolocation')
            return Promise.resolve({ state: cfg.geo === 'denied' ? 'denied' : 'granted', onchange: null, addEventListener() {}, removeEventListener() {} });
          return nq(d);
        };
      }
    } catch (e) {}
  }

  /* ================= matchMedia + stylesheet emulation ================= */
  const nativeMM = window.matchMedia && window.matchMedia.bind(window);
  if (nativeMM) {
    window.matchMedia = function (q) {
      const mql = nativeMM(cfg ? rewriteQuery(q, cfg) : q);
      return new Proxy(mql, {
        get(t, p) { if (p === 'media') return String(q); const v = t[p]; return typeof v === 'function' ? v.bind(t) : v; },
        set(t, p, v) { t[p] = v; return true; },
      });
    };
  }

  const origMedia = new WeakMap();
  function fixMedia(owner, list) {
    let o = origMedia.get(owner);
    if (o === undefined) { o = list.mediaText; origMedia.set(owner, o); }
    if (!o || !FEATURE_HINT.test(o)) return;
    const n = rewriteQuery(o, cfg);
    if (n !== list.mediaText) list.mediaText = n;
  }
  function walkRules(rules, depth) {
    if (!rules || depth > 6) return;
    for (let i = 0; i < rules.length; i++) {
      const r = rules[i];
      if (r.media) fixMedia(r, r.media);
      if (r.styleSheet) walkSheet(r.styleSheet, depth + 1);
      if (r.cssRules && r.cssRules.length) walkRules(r.cssRules, depth + 1);
    }
  }
  function walkSheet(sheet, depth) {
    try {
      if (sheet.media) fixMedia(sheet, sheet.media);
      walkRules(sheet.cssRules, depth || 0);
    } catch (e) { /* cross-origin sheet */ }
  }
  function processAll() {
    if (!cfg) return;
    try { for (const s of document.styleSheets) walkSheet(s, 0); } catch (e) {}
    try { for (const s of document.adoptedStyleSheets || []) walkSheet(s, 0); } catch (e) {}
  }
  let pt = 0;
  const scheduleProcess = () => { clearTimeout(pt); pt = setTimeout(processAll, 60); };

  /* ================= Touch emulation ================= */
  const root = () => document.head || document.documentElement;
  const CURSOR = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='26' height='26'><circle cx='13' cy='13' r='11' fill='rgba(90,90,90,.35)' stroke='white' stroke-width='2'/></svg>\") 13 13, auto";
  let touchProps = [], cursorEl = null;

  function syncTouch() {
    const on = !!(cfg && cfg.touch);
    if (on) {
      [window, document].forEach((o) => {
        if (!('ontouchstart' in o)) {
          try { Object.defineProperty(o, 'ontouchstart', { value: null, writable: true, configurable: true }); touchProps.push(o); } catch (e) {}
        }
      });
      if (!cursorEl && root()) {
        cursorEl = document.createElement('style');
        cursorEl.textContent = 'html, html * { cursor: ' + CURSOR + ' !important; }';
        root().appendChild(cursorEl);
      }
    } else {
      touchProps.forEach((o) => { try { delete o.ontouchstart; } catch (e) {} });
      touchProps = [];
      if (cursorEl) { cursorEl.remove(); cursorEl = null; }
    }
  }

  const isEditable = (el) => !!(el && el.closest && el.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"]'));
  const st = { down: false, sx: 0, sy: 0, lx: 0, ly: 0, t: 0, vx: 0, vy: 0, target: null, moved: false, blocked: false, scroller: null, suppress: false, raf: 0 };

  function mkTouch(type, x, y, target) {
    const t = new Touch({ identifier: 1, target, clientX: x, clientY: y, screenX: x, screenY: y, pageX: x + window.scrollX, pageY: y + window.scrollY, radiusX: 11, radiusY: 11, rotationAngle: 0, force: 1 });
    const list = type === 'touchend' ? [] : [t];
    return new TouchEvent(type, { touches: list, targetTouches: list, changedTouches: [t], bubbles: true, cancelable: true, composed: true, view: window });
  }
  function findScroller(el) {
    for (; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      const cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) return el;
      if (/(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 1) return el;
    }
    return document.scrollingElement || document.documentElement;
  }
  const scrollBy = (el, dx, dy) => {
    if (el === document.scrollingElement || el === document.documentElement) window.scrollBy(dx, dy);
    else el.scrollBy(dx, dy);
  };
  const touchActive = () => !!(cfg && cfg.touch) && typeof Touch !== 'undefined' && typeof TouchEvent !== 'undefined';

  function momentum() {
    cancelAnimationFrame(st.raf);
    const step = () => {
      st.vx *= 0.95; st.vy *= 0.95;
      if (Math.abs(st.vx) < 0.02 && Math.abs(st.vy) < 0.02) return;
      scrollBy(st.scroller, st.vx * 16, st.vy * 16);
      st.raf = requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }
  function endTouch(e) {
    if (!st.down) return;
    st.down = false;
    try { st.target.dispatchEvent(mkTouch('touchend', e.clientX, e.clientY, st.target)); } catch (er) {}
    if (st.moved) {
      st.suppress = true;
      setTimeout(() => (st.suppress = false), 60);
      if (!st.blocked && st.scroller && performance.now() - st.t < 80) momentum();
    }
  }

  window.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || !touchActive()) return;
    cancelAnimationFrame(st.raf);
    st.down = true; st.sx = st.lx = e.clientX; st.sy = st.ly = e.clientY;
    st.t = performance.now(); st.vx = st.vy = 0;
    st.target = e.target; st.moved = false; st.scroller = null;
    const ev = mkTouch('touchstart', e.clientX, e.clientY, e.target);
    e.target.dispatchEvent(ev);
    st.blocked = ev.defaultPrevented || isEditable(e.target);
    if (!isEditable(e.target)) {
      e.preventDefault();
      const a = document.activeElement;
      if (a && a !== document.body && a.blur) a.blur();
    }
  }, true);

  window.addEventListener('mousemove', (e) => {
    if (!st.down) return;
    if (e.buttons === 0) { endTouch(e); return; }
    if (!st.moved && Math.hypot(e.clientX - st.sx, e.clientY - st.sy) > 6) st.moved = true;
    const ev = mkTouch('touchmove', e.clientX, e.clientY, st.target);
    st.target.dispatchEvent(ev);
    if (ev.defaultPrevented) st.blocked = true;
    if (st.moved && !st.blocked) {
      if (!st.scroller) st.scroller = findScroller(st.target);
      const dx = st.lx - e.clientX, dy = st.ly - e.clientY;
      scrollBy(st.scroller, dx, dy);
      const now = performance.now(), dt = Math.max(1, now - st.t);
      st.vx = 0.6 * st.vx + 0.4 * (dx / dt); st.vy = 0.6 * st.vy + 0.4 * (dy / dt);
      st.t = now;
    }
    st.lx = e.clientX; st.ly = e.clientY;
  }, true);

  window.addEventListener('mouseup', endTouch, true);
  document.addEventListener('mouseleave', endTouch, true);
  window.addEventListener('blur', () => { if (st.down) endTouch({ clientX: st.lx, clientY: st.ly }); });
  window.addEventListener('click', (e) => {
    if (st.suppress) { e.stopImmediatePropagation(); e.preventDefault(); st.suppress = false; }
  }, true);

  /* ================= Reporters (nav, meta, scroll, console, network) ================= */
  const reportNav = () => send('nav', { href: location.href, title: document.title });
  const reportMeta = () => {
    const m = document.querySelector('meta[name="viewport" i]');
    send('meta', { viewport: m ? m.getAttribute('content') || '' : null });
  };
  ['pushState', 'replaceState'].forEach((k) => {
    const o = history[k];
    history[k] = function () { const r = o.apply(this, arguments); setTimeout(reportNav, 0); return r; };
  });
  window.addEventListener('popstate', reportNav);
  window.addEventListener('hashchange', reportNav);

  document.addEventListener('DOMContentLoaded', () => {
    reportNav(); reportMeta();
    if (!cfg) send('hello');
    syncTouch(); scheduleProcess();
    try {
      new MutationObserver(reportMeta).observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ['content', 'name'] });
      const title = document.querySelector('title');
      if (title) new MutationObserver(reportNav).observe(title, { childList: true, characterData: true, subtree: true });
    } catch (e) {}
  });
  window.addEventListener('load', () => { reportNav(); scheduleProcess(); });
  try {
    new MutationObserver((muts) => {
      for (const m of muts) for (const n of m.addedNodes)
        if (n.nodeType === 1 && (n.tagName === 'STYLE' || n.tagName === 'LINK')) { scheduleProcess(); return; }
    }).observe(document, { childList: true, subtree: true });
  } catch (e) {}
  document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'LINK') scheduleProcess(); }, true);

  let sraf = 0, ignoreScrollUntil = 0;
  window.addEventListener('scroll', () => {
    if (sraf) return;
    sraf = requestAnimationFrame(() => {
      sraf = 0;
      if (performance.now() < ignoreScrollUntil) return;
      const el = document.scrollingElement || document.documentElement;
      const my = el.scrollHeight - el.clientHeight, mx = el.scrollWidth - el.clientWidth;
      send('scroll', { fx: mx > 0 ? el.scrollLeft / mx : 0, fy: my > 0 ? el.scrollTop / my : 0 });
    });
  }, { passive: true });

  const fmt = (a) => {
    try {
      if (a instanceof Error) return a.stack || a.message;
      if (typeof a === 'string') return a;
      if (typeof a === 'function') return String(a);
      return JSON.stringify(a, (k, v) => (typeof v === 'bigint' ? String(v) : v));
    } catch (e) { return String(a); }
  };
  const report = (level, text) => send('console', { level, text: String(text).slice(0, 800) });
  ['error', 'warn'].forEach((level) => {
    const o = console[level];
    console[level] = function () {
      try { report(level, Array.prototype.map.call(arguments, fmt).join(' ')); } catch (e) {}
      return o.apply(this, arguments);
    };
  });
  window.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t !== window && (t.src || t.href)) report('error', 'Failed to load <' + t.tagName.toLowerCase() + '> ' + (t.src || t.href));
    else report('error', 'Uncaught ' + e.message + ' (' + String(e.filename || '').split('/').pop() + ':' + e.lineno + ')');
  }, true);
  window.addEventListener('unhandledrejection', (e) => report('error', 'Unhandled rejection: ' + fmt(e.reason)));

  if (window.fetch) {
    const nf = window.fetch;
    window.fetch = function (input, init) {
      const method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      const url = typeof input === 'string' ? input : (input && input.url) || String(input);
      return nf.apply(this, arguments).then(
        (res) => { if (res.status >= 400) report(res.status >= 500 ? 'error' : 'warn', 'fetch ' + method + ' ' + url + ' → ' + res.status); return res; },
        (err) => { report('error', 'fetch ' + method + ' ' + url + ' failed: ' + (err && err.message)); throw err; }
      );
    };
  }
  if (window.XMLHttpRequest) {
    const P = XMLHttpRequest.prototype, no = P.open, ns = P.send;
    P.open = function (m, u) { this.__ms = [String(m).toUpperCase(), String(u)]; return no.apply(this, arguments); };
    P.send = function () {
      this.addEventListener('loadend', () => {
        if (!this.__ms) return;
        if (this.status >= 400) report(this.status >= 500 ? 'error' : 'warn', 'XHR ' + this.__ms[0] + ' ' + this.__ms[1] + ' → ' + this.status);
        else if (this.status === 0) report('error', 'XHR ' + this.__ms[0] + ' ' + this.__ms[1] + ' failed');
      });
      return ns.apply(this, arguments);
    };
  }

  /* ================= Messages from the simulator ================= */
  const mediaKey = (c) => [c.dark, c.reduceMotion, c.touch, c.dpr, c.sw, c.sh].join('|');
  let lastMediaKey = cfg ? mediaKey(cfg) : '';

  function setCfg(c) {
    cfg = c;
    try { window.name = 'mobsim:' + JSON.stringify(c); } catch (e) {}
    syncTouch();
    const k = mediaKey(c);
    if (k !== lastMediaKey) { lastMediaKey = k; scheduleProcess(); }
  }

  window.addEventListener('message', (e) => {
    if (e.source !== window.parent || (PARENT !== '*' && e.origin !== PARENT)) return;
    const m = e.data;
    if (!m || m.__mobsim !== 1) return;
    switch (m.type) {
      case 'config': setCfg(m.cfg); break;
      case 'reload': location.reload(); break;
      case 'back': history.back(); break;
      case 'forward': history.forward(); break;
      case 'scrollTo': {
        const el = document.scrollingElement || document.documentElement;
        ignoreScrollUntil = performance.now() + 250;
        el.scrollTo(m.fx * Math.max(0, el.scrollWidth - el.clientWidth), m.fy * Math.max(0, el.scrollHeight - el.clientHeight));
        break;
      }
    }
  });

  if (cfg) { syncTouch(); } else { send('hello'); }
  if (T) T.api = { getCfg: () => cfg, setCfg, processAll };
})();
