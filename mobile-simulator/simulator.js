const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ================= Icons ================= */
const ICONS = {
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  foldable: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M12 4v16"/>',
  tablet: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M11 18h2"/>',
  laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M2.5 19h19"/>',
  desktop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  tv: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 21h8M9 3l3 3 3-3"/>',
  watch: '<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l.7-3h4.6l.7 3M9 18l.7 3h4.6l.7-3"/>',
  breakpoint: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  reload: '<path d="M21 12a9 9 0 11-3-6.7L21 8M21 3v5h-5"/>',
  rotate: '<path d="M3 12a9 9 0 0115.5-6.2L21 8M21 3v5h-5M21 12a9 9 0 01-15.5 6.2L3 16M3 21v-5h5"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
  moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  forward: '<path d="M9 5l7 7-7 7"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  dots: '<circle cx="12" cy="5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="19" r="1.4"/>',
};
const svg = (name, fill) =>
  `<svg viewBox="0 0 24 24" fill="${fill ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
function paintIcons(root = document) {
  $$("[data-ico]", root).forEach((el) => (el.innerHTML = svg(el.dataset.ico)));
}

const STATUS_HTML =
  '<span class="tm">9:41</span><span class="si">' +
  '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg>' +
  '<svg viewBox="0 0 16 12"><path d="M8 11.5l2.1-2.3a3 3 0 00-4.2 0zM3.7 7a6.2 6.2 0 018.6 0l-1.3 1.4a4.3 4.3 0 00-6 0zM1 4.2a10 10 0 0114 0l-1.3 1.4a8 8 0 00-11.4 0z"/></svg>' +
  '<svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="22" height="11" rx="3.5" fill="none" stroke="currentColor" opacity=".5"/><rect x="2" y="2" width="19" height="8" rx="2.2"/><rect x="24" y="4" width="2" height="4" rx="1" opacity=".5"/></svg>' +
  "</span>";

/* ================= Constants ================= */
const GEO = {
  "Kathmandu": { lat: 27.7172, lng: 85.324 }, "San Francisco": { lat: 37.7749, lng: -122.4194 },
  "New York": { lat: 40.7128, lng: -74.006 }, "London": { lat: 51.5074, lng: -0.1278 },
  "Berlin": { lat: 52.52, lng: 13.405 }, "Mumbai": { lat: 19.076, lng: 72.8777 },
  "Tokyo": { lat: 35.6762, lng: 139.6503 }, "Sydney": { lat: -33.8688, lng: 151.2093 },
};
const LANGS = [
  ["en-US", "English (US)"], ["en-GB", "English (UK)"], ["ne-NP", "नेपाली (Nepal)"], ["hi-IN", "हिन्दी (India)"],
  ["es-ES", "Español"], ["fr-FR", "Français"], ["de-DE", "Deutsch"], ["pt-BR", "Português (Brasil)"],
  ["ru-RU", "Русский"], ["ja-JP", "日本語"], ["ko-KR", "한국어"], ["zh-CN", "中文 (简体)"], ["ar-SA", "العربية (RTL)"],
];
const ACC_H = { laptop: 14, monitor: 68, tv: 26, none: 0 };
const MOBILE_CATS = ["phone", "foldable", "tablet", "watch"];
const SEED_NAMES = ["iPhone 16 / 15 / 14 Pro", "iPad mini", "MacBook Air 13\"", "Pixel 9 / 9 Pro / 8 / 7", "Galaxy S25 / S24"];

/* ================= State ================= */
const prefs = {
  theme: "dark", sidebar: true, tab: "devices", frameOn: true, detailsOn: true, zoom: "fit",
  touch: "auto", dark: "auto", reduceMotion: false, dpr: "auto", lang: "auto", geo: "off",
  browser: "auto", honorViewport: true, uaOn: true, guides: false, compare: false,
  syncScroll: true, syncNav: true, single: null, multi: null,
};
const state = { url: "", tabId: null, cat: "all", q: "", scale: 1, freeze: null, warned: false };
let screens = [], active = null, favs = new Set(), logs = [], sid = 0, navLog = [];

let saveT;
function save() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    const ser = screens.map(serial);
    if (prefs.compare) prefs.multi = ser; else prefs.single = ser.slice(0, 1);
    chrome.storage.local.set({ prefs, favs: [...favs] });
  }, 150);
}

/* ================= Screen model ================= */
function makeScreen(dev, w, h) {
  return { id: "s" + ++sid, dev, w: w ?? dev.w, h: h ?? dev.h, meta: { viewport: undefined }, href: "", title: "", injected: false, noHelper: false, ignoreScrollUntil: 0, _cfgKey: "", _sbKey: "", _topKey: "", _botKey: "", el: null };
}
function makeCustom(sc) {
  if (sc.dev.custom) return;
  sc.dev = { ...sc.dev, custom: true, baseKey: sc.dev.key, key: "custom:" + sc.id, name: "Custom size" };
  markActive();
}
const serial = (s) => ({ key: s.dev.custom ? s.dev.baseKey : s.dev.key, w: s.w, h: s.h, custom: !!s.dev.custom });
function hydrate(arr) {
  return arr.map((s) => {
    const base = DEVICES.find((d) => d.key === s.key) || DEVICES[0];
    const sc = makeScreen(base);
    if (s.custom) makeCustom(sc);
    sc.w = clamp(s.w || base.w, 100, 6000);
    sc.h = clamp(s.h || base.h, 100, 6000);
    return sc;
  });
}

/* ================= Emulation config ================= */
const isMobile = (sc) => (sc.dev.cat === "breakpoint" ? sc.w <= 820 : MOBILE_CATS.includes(sc.dev.cat));
const touchOn = (sc) => prefs.touch === "on" || (prefs.touch === "auto" && isMobile(sc));
const dprOf = (sc) => (prefs.dpr === "auto" ? sc.dev.dpr || 1 : parseFloat(prefs.dpr));
const uaOf = (sc) => (prefs.uaOn && sc.dev.ua ? sc.dev.ua : null);

function cfgFor(sc) {
  const ua = uaOf(sc), plat = platformOf(sc.dev);
  const np = NAVPLAT[plat];
  return {
    ua,
    platform: ua && np ? (typeof np === "function" ? np(ua) : np) : null,
    mobile: !!ua && isMobile(sc) && (plat === "ios" || plat === "android"),
    touch: touchOn(sc),
    dpr: dprOf(sc),
    sw: sc.w, sh: sc.h,
    ori: sc.w <= sc.h ? "portrait" : "landscape",
    dark: prefs.dark,
    reduceMotion: prefs.reduceMotion,
    lang: prefs.lang === "auto" ? null : prefs.lang,
    geo: prefs.geo === "off" ? null : prefs.geo === "denied" ? "denied" : GEO[prefs.geo] || null,
  };
}

function post(sc, msg) {
  try { sc.el.frame.contentWindow.postMessage({ __mobsim: 1, ...msg }, "*"); } catch (e) {}
}
function pushConfig(sc, force) {
  const cfg = cfgFor(sc), key = JSON.stringify(cfg);
  if (!force && key === sc._cfgKey) return;
  sc._cfgKey = key;
  post(sc, { type: "config", cfg });
}

/* ================= Network rules ================= */
async function applyRules() {
  if (state.tabId == null || !screens.length) return;
  const sc0 = screens[0];
  const action = {
    type: "modifyHeaders",
    responseHeaders: [
      { header: "x-frame-options", operation: "remove" },
      { header: "content-security-policy", operation: "remove" },
    ],
  };
  const req = [];
  const ua = uaOf(sc0);
  if (ua) req.push({ header: "user-agent", operation: "set", value: ua });
  if (prefs.lang !== "auto") req.push({ header: "accept-language", operation: "set", value: `${prefs.lang},${prefs.lang.split("-")[0]};q=0.9` });
  if (req.length) action.requestHeaders = req;
  await chrome.declarativeNetRequest.updateSessionRules({
    removeRuleIds: [1],
    addRules: [{ id: 1, priority: 1, action, condition: { tabIds: [state.tabId], resourceTypes: ["sub_frame"] } }],
  });
}

/* ================= Metrics & layout ================= */
function layoutWidth(sc) {
  if (!prefs.honorViewport || !isMobile(sc)) return sc.w;
  const v = sc.meta.viewport;
  if (v === undefined) return sc.w;
  if (v === null) return 980;
  const m = /width\s*=\s*([^,;\s]+)/i.exec(v);
  if (m) {
    if (/device-width/i.test(m[1])) return sc.w;
    const n = parseFloat(m[1]);
    if (n > 0) return clamp(n, 200, 10000);
  }
  return /initial-scale/i.test(v) ? sc.w : 980;
}
function browserKind(sc) {
  if (prefs.browser === "off") return null;
  if (!["phone", "foldable", "tablet"].includes(sc.dev.cat)) return null;
  if (prefs.browser === "safari" || prefs.browser === "chrome") return prefs.browser;
  const p = platformOf(sc.dev);
  return p === "ios" ? "safari" : p === "android" ? "chrome" : null;
}
function frameMetrics(sc) {
  const d = sc.dev, framed = prefs.frameOn, portrait = sc.w <= sc.h;
  const bz = framed ? d.bezel : 0, rad = framed ? d.radius : 0;
  const accType = framed ? d.acc || "none" : "none";
  const accH = ACC_H[accType] || 0;
  const kind = browserKind(sc), tablet = d.cat === "tablet";
  let sb = 0, top = 0, bot = 0, safeT = 0, safeB = 0;
  if (d.f === "island") safeT = 59; else if (d.f === "notch") safeT = 47; else if (d.f === "punch") safeT = 28;
  else if (d.cat === "phone" && platformOf(d) === "ios") safeT = 20;
  if (d.home) safeB = 34;
  if (kind && portrait) {
    if (kind === "safari") { sb = tablet ? 24 : safeT || 20; top = tablet ? 50 : 0; bot = tablet ? 0 : d.home ? 83 : 44; }
    else { sb = safeT ? Math.min(safeT, 32) : 24; top = 56; }
  } else if (kind) {
    if (kind === "safari") { top = tablet ? 50 : 0; bot = tablet ? 0 : 36; } else top = 48;
  }
  const vpH = Math.max(50, sc.h - sb - top - bot);
  return { bz, rad, accType, accH, kind, sb, top, bot, vpH, safeT, safeB, portrait, tablet,
    totalW: sc.w + bz * 2, totalH: sc.h + bz * 2, rigH: sc.h + bz * 2 + accH, lw: layoutWidth(sc), dark: prefs.dark === "dark" };
}
function computeScale(ms) {
  if (prefs.zoom !== "fit") return parseFloat(prefs.zoom);
  const st = $("#stage"), aw = st.clientWidth - 90, ah = st.clientHeight - 90;
  let s;
  if (ms.length === 1) s = Math.min(aw / ms[0].totalW, ah / ms[0].rigH, 1);
  else {
    const sumW = ms.reduce((a, x) => a + x.totalW, 0) + 48 * ms.length + 120;
    const maxH = Math.max(...ms.map((x) => x.rigH));
    s = Math.min(aw / sumW, (ah - 50) / maxH, 1);
  }
  return Number.isFinite(s) ? Math.max(s, 0.1) : 1;
}
const hostOf = (sc) => { try { return new URL(sc.href || state.url).host || "localhost"; } catch (e) { return "localhost"; } };

function barsHTML(sc, m) {
  const host = esc(hostOf(sc));
  const lock = `<span style="display:inline-flex;width:13px;height:13px">${svg("lock")}</span>`;
  if (m.kind === "safari") {
    const pill = `<span class="aa">aA</span><div class="urlpill">${lock}<span class="host">${host}</span></div><span class="ic">${svg("reload")}</span>`;
    return { top: m.top ? `<div class="urlpill">${lock}<span class="host">${host}</span></div><span class="ic">${svg("reload")}</span>` : "", bot: m.bot ? pill : "" };
  }
  if (m.kind === "chrome")
    return { top: `<div class="urlpill">${lock}<span class="host">${host}</span></div><span class="tabs-n">1</span><span class="ic">${svg("dots")}</span>`, bot: "" };
  return { top: "", bot: "" };
}

function renderScreen(sc, m, scale) {
  const e = sc.el, d = sc.dev, framed = prefs.frameOn;
  e.card.classList.toggle("active", sc === active);
  e.device.className = "device" + (framed ? " framed" : "");
  e.device.style.padding = m.bz + "px";
  e.device.style.borderRadius = d.round && framed ? "50%" : m.rad + "px";
  e.screen.style.width = sc.w + "px";
  e.screen.style.height = sc.h + "px";
  e.screen.style.borderRadius = d.round && framed ? "50%" : Math.max(0, m.rad - m.bz) + "px";
  e.screen.className = "screen" + (m.dark ? " cdark" : "") + (m.kind ? " k-" + m.kind : "");

  // status bar + browser bars
  e.sbar.style.display = m.sb ? "flex" : "none";
  e.sbar.style.height = m.sb + "px";
  e.sbar.classList.toggle("tall", m.sb > 40);
  if (m.sb && sc._sbKey !== "1") { e.sbar.innerHTML = STATUS_HTML; sc._sbKey = "1"; }
  const bars = barsHTML(sc, m);
  e.btop.style.display = m.top ? "flex" : "none";
  e.btop.style.height = m.top + "px";
  if (sc._topKey !== bars.top) { e.btop.innerHTML = bars.top; sc._topKey = bars.top; }
  e.bbot.style.display = m.bot ? "flex" : "none";
  e.bbot.style.height = m.bot + "px";
  e.bbot.style.paddingBottom = m.bot > 50 ? "30px" : "0";
  if (sc._botKey !== bars.bot) { e.bbot.innerHTML = bars.bot; sc._botKey = bars.bot; }

  // viewport / iframe (layout viewport may differ from screen width, like a real phone)
  const k = sc.w / m.lw;
  e.vp.style.height = m.vpH + "px";
  e.frame.style.width = m.lw + "px";
  e.frame.style.height = m.vpH / k + "px";
  e.frame.style.transform = Math.abs(k - 1) < 1e-6 ? "none" : `scale(${k})`;

  // overlays
  const show = framed && prefs.detailsOn && m.portrait;
  e.island.style.display = show && d.f === "island" ? "block" : "none";
  e.notch.style.display = show && d.f === "notch" ? "block" : "none";
  e.punch.style.display = show && d.f === "punch" ? "block" : "none";
  e.home.style.display = show && d.home ? "block" : "none";
  const g = prefs.guides && m.portrait;
  e.safeTop.style.display = g && m.safeT ? "block" : "none";
  e.safeTop.style.height = m.safeT + "px";
  e.safeTop.textContent = `safe-area-inset-top ${m.safeT}px`;
  e.safeBot.style.display = g && m.safeB ? "flex" : "none";
  e.safeBot.style.height = m.safeB + "px";
  e.safeBot.textContent = `safe-area-inset-bottom ${m.safeB}px`;

  // accessory
  e.acc.className = "acc acc-" + m.accType;
  e.acc.style.width = m.totalW + "px";
  const accHTML = m.accType === "laptop" ? '<div class="base"></div>' : m.accType === "monitor" ? '<div class="neck"></div><div class="foot"></div>' : m.accType === "tv" ? '<div class="legs"><i></i><i></i></div>' : "";
  if (e.acc.dataset.t !== m.accType) { e.acc.innerHTML = accHTML; e.acc.dataset.t = m.accType; }

  // scale
  e.rig.style.width = m.totalW + "px";
  e.rig.style.height = m.rigH + "px";
  e.rig.style.transform = `scale(${scale})`;
  e.scaler.style.width = m.totalW * scale + "px";
  e.scaler.style.height = m.rigH * scale + "px";
  e.card.style.width = prefs.compare ? Math.max(m.totalW * scale, 220) + "px" : "";

  e.dim.textContent = `${sc.w}×${sc.h}`;
  const want = d.custom ? "__custom" : d.key;
  if (e.dsel.value !== want) e.dsel.value = want;

  pushConfig(sc);
}

function layoutAll() {
  if (!screens.length) return;
  const ms = screens.map(frameMetrics);
  const scale = state.freeze ?? computeScale(ms);
  state.scale = scale;
  screens.forEach((sc, i) => renderScreen(sc, ms[i], scale));
  updateChrome(ms[screens.indexOf(active)] || ms[0], scale);
}

function updateChrome(m, scale) {
  const sc = active || screens[0];
  if (document.activeElement !== $("#w")) $("#w").value = sc.w;
  if (document.activeElement !== $("#h")) $("#h").value = sc.h;
  const cfg = cfgFor(sc), k = sc.w / m.lw;
  $("#sName").textContent = sc.dev.name + (screens.length > 1 ? `  (${screens.indexOf(sc) + 1}/${screens.length})` : "");
  $("#sInfo").textContent =
    `${sc.w}×${sc.h} · viewport ${Math.round(m.lw)}×${Math.round(m.vpH / k)} · @${cfg.dpr}x` +
    (cfg.touch ? " · touch" : "") + (cfg.dark !== "auto" ? ` · ${cfg.dark}` : "") + ` · ${Math.round(scale * 100)}%`;
  const emu = $("#sEmu");
  const anyOk = screens.some((s) => s.injected), anyBad = screens.some((s) => s.noHelper);
  emu.className = "emu " + (anyBad ? "warn" : anyOk ? "ok" : "");
  emu.textContent = anyBad ? "limited emulation" : anyOk ? "emulation active" : "connecting…";
  const ua = uaOf(screens[0]);
  $("#sUA").textContent = (screens.length > 1 ? "server UA = screen 1 · " : "") + (ua ? ua : "UA: browser default");
  $("#sUA").title = ua || "Browser default";
  $("#tFrame").setAttribute("aria-pressed", prefs.frameOn);
  $("#tDetails").setAttribute("aria-pressed", prefs.detailsOn);
  $("#tCompare").setAttribute("aria-pressed", prefs.compare);
}

/* ================= Stage building ================= */
function deviceOptions() {
  let html = "";
  CATS.forEach((c) => {
    html += `<optgroup label="${c.label}">` + DEVICES.filter((d) => d.cat === c.id).map((d) => `<option value="${esc(d.key)}">${esc(d.name)}</option>`).join("") + "</optgroup>";
  });
  return html + '<option value="__custom">Custom size</option>';
}
let DEVICE_OPTIONS = "";

function buildCard(sc) {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-head">
      <select class="dsel"></select><span class="dim"></span>
      <button class="mini rot" title="Rotate">⟲</button><button class="mini del" title="Remove">✕</button>
    </div>
    <div class="scaler"><div class="rig">
      <div class="device framed">
        <div class="screen">
          <div class="sbar"></div><div class="btop"></div>
          <div class="vp"><iframe allow="clipboard-read; clipboard-write; geolocation; fullscreen"></iframe></div>
          <div class="bbot"></div>
          <div class="safe-top"></div><div class="safe-bot"></div>
          <div class="island"></div><div class="notch"></div><div class="punch"></div><div class="home"></div>
        </div>
        <div class="handle hr" data-mode="w"></div><div class="handle hb" data-mode="h"></div><div class="handle hc" data-mode="wh"></div>
      </div>
      <div class="acc"></div>
    </div></div>`;
  const q = (s) => $(s, card);
  sc.el = {
    card, dsel: q(".dsel"), dim: q(".dim"), scaler: q(".scaler"), rig: q(".rig"), device: q(".device"), screen: q(".screen"),
    sbar: q(".sbar"), btop: q(".btop"), vp: q(".vp"), frame: q("iframe"), bbot: q(".bbot"),
    safeTop: q(".safe-top"), safeBot: q(".safe-bot"), island: q(".island"), notch: q(".notch"), punch: q(".punch"), home: q(".home"), acc: q(".acc"),
  };
  sc.el.dsel.innerHTML = DEVICE_OPTIONS;
  sc.el.dsel.addEventListener("change", () => {
    if (sc.el.dsel.value === "__custom") return;
    setDevice(sc, DEVICES.find((d) => d.key === sc.el.dsel.value));
  });
  q(".rot").addEventListener("click", () => rotate(sc));
  q(".del").addEventListener("click", () => removeScreen(sc));
  card.addEventListener("pointerdown", () => { if (active !== sc) setActive(sc); }, true);
  $$(".handle", card).forEach((h) => setupHandle(sc, h));
  sc.el.frame.addEventListener("load", () => {
    if (sc === screens[0]) $("#progress").className = "done";
    clearTimeout(sc._injT);
    sc._injT = setTimeout(() => {
      const src = sc.el.frame.getAttribute("src");
      if (!sc.injected && src && src !== "about:blank") {
        sc.noHelper = true;
        updateChrome(frameMetrics(active || screens[0]), state.scale);
        if (!state.warned) { state.warned = true; toast("Emulation helper didn't attach to this page — device size and UA header still apply.", 5200); }
      }
    }, 1800);
  });
  return card;
}

function renderStage() {
  const row = $("#row");
  row.innerHTML = "";
  row.classList.toggle("compare", prefs.compare);
  screens.forEach((sc) => row.appendChild(buildCard(sc)));
  if (prefs.compare && screens.length < 5) {
    const add = document.createElement("button");
    add.className = "addcard";
    add.innerHTML = `<span data-ico="plus"></span><span>Add screen</span>`;
    add.addEventListener("click", addScreen);
    row.appendChild(add);
    paintIcons(add);
  }
  if (!screens.includes(active)) active = screens[0];
  screens.forEach(loadScreen);
  layoutAll();
}

function loadScreen(sc) {
  sc.injected = false; sc.noHelper = false; sc.meta.viewport = undefined; sc._cfgKey = "";
  const f = sc.el.frame;
  f.name = "mobsim:" + JSON.stringify(cfgFor(sc));
  if (sc === screens[0]) { const p = $("#progress"); p.className = ""; void p.offsetWidth; p.className = "loading"; }
  f.src = state.url || "about:blank";
}
const reloadAll = () => screens.forEach(reloadScreen);
function reloadScreen(sc) {
  if (sc.injected) post(sc, { type: "reload" }); else loadScreen(sc);
}

/* ================= Screen actions ================= */
function setActive(sc) {
  active = sc;
  markActive();
  layoutAll();
}
async function setDevice(sc, dev) {
  if (!dev) return;
  const before = cfgFor(sc);
  sc.dev = dev; sc.w = dev.w; sc.h = dev.h;
  sc.meta.viewport = undefined;
  await applyRules();
  const after = cfgFor(sc);
  layoutAll();
  markActive();
  save();
  if (before.ua !== after.ua || before.touch !== after.touch) loadScreen(sc);
  else pushConfig(sc, true);
}
function rotate(sc = active) {
  [sc.w, sc.h] = [sc.h, sc.w];
  layoutAll();
  save();
}
function addScreen() {
  const used = new Set(screens.map((s) => s.dev.name));
  const name = SEED_NAMES.find((n) => !used.has(n));
  const dev = (name && findDevice(name)) || DEVICES.find((d) => !used.has(d.name)) || DEVICES[0];
  screens.push(makeScreen(dev));
  applyRules().then(() => { renderStage(); save(); });
}
function removeScreen(sc) {
  if (screens.length < 2) return;
  screens = screens.filter((s) => s !== sc);
  if (active === sc) active = screens[0];
  applyRules().then(() => { renderStage(); save(); });
}
function toggleCompare() {
  if (!prefs.compare) {
    prefs.single = [serial(active)];
    const seed = prefs.multi && prefs.multi.length ? prefs.multi : [serial(active), ...["iPad mini", "MacBook Air 13\""].map((n) => ({ key: findDevice(n).key }))];
    prefs.compare = true;
    screens = hydrate(seed);
  } else {
    prefs.multi = screens.map(serial);
    prefs.single = [serial(active)];
    prefs.compare = false;
    screens = hydrate(prefs.single);
  }
  active = screens[0];
  applyRules().then(() => { renderStage(); markActive(); save(); });
}

/* ================= Resize handles ================= */
function setupHandle(sc, el) {
  const mode = el.dataset.mode;
  el.addEventListener("pointerdown", (ev) => {
    ev.preventDefault(); ev.stopPropagation();
    el.setPointerCapture(ev.pointerId);
    setActive(sc);
    makeCustom(sc);
    state.freeze = state.scale;
    $("#stage").classList.add("dragging");
    const move = (e) => {
      const r = sc.el.device.getBoundingClientRect(), s = state.freeze, m = frameMetrics(sc);
      if (mode.includes("w")) sc.w = clamp(Math.round((e.clientX - r.left) / s - 2 * m.bz), 100, 6000);
      if (mode.includes("h")) sc.h = clamp(Math.round((e.clientY - r.top) / s - 2 * m.bz), 100, 6000);
      layoutAll();
    };
    const up = () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      state.freeze = null;
      $("#stage").classList.remove("dragging");
      layoutAll();
      save();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  });
}

/* ================= URL ================= */
function normalize(u) {
  u = (u || "").trim();
  if (!u) return "";
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(u)) u = (/^(localhost|127\.|0\.0\.0\.0|\[::1\]|.*\.local)/.test(u) ? "http://" : "https://") + u;
  try { return new URL(u).href; } catch (e) { return u; }
}
function setUrl(href) {
  state.url = href;
  if (document.activeElement !== $("#url")) $("#url").value = href;
}
const sameUrl = (a, b) => { try { return new URL(a).href === new URL(b).href; } catch (e) { return a === b; } };
async function go() {
  state.url = normalize($("#url").value);
  $("#url").value = state.url;
  await applyRules();
  screens.forEach(loadScreen);
}

/* ================= Messages from frames ================= */
window.addEventListener("message", (e) => {
  const m = e.data;
  if (!m || m.__mobsim !== 1) return;
  const sc = screens.find((s) => s.el && s.el.frame.contentWindow === e.source);
  if (!sc) return;
  switch (m.type) {
    case "hello": sc.injected = true; pushConfig(sc, true); updateChrome(frameMetrics(active || screens[0]), state.scale); break;
    case "nav": onNav(sc, m); break;
    case "meta": sc.injected = true; sc.meta.viewport = m.viewport; layoutAll(); break;
    case "scroll": onScroll(sc, m); break;
    case "console": addLog(sc, m); break;
  }
});

function onNav(sc, m) {
  sc.href = m.href; sc.title = m.title || ""; sc.injected = true; sc.noHelper = false;
  const multi = screens.length > 1;
  if (!multi || prefs.syncNav || sc === screens[0]) setUrl(m.href);
  if (multi && prefs.syncNav) {
    const now = Date.now();
    navLog = navLog.filter((t) => now - t < 5000);
    for (const o of screens) {
      if (o === sc || !o.href || sameUrl(o.href, m.href)) continue;
      navLog.push(now);
      if (navLog.length > 8) { prefs.syncNav = false; syncPrefUI(); toast("Navigation sync paused (redirect loop?)"); break; }
      o.el.frame.src = m.href;
    }
  }
  if (sc === screens[0]) document.title = "Sim · " + (m.title || hostOf(sc));
  layoutAll();
}
function onScroll(sc, m) {
  if (screens.length < 2 || !prefs.syncScroll || Date.now() < sc.ignoreScrollUntil) return;
  screens.forEach((o) => {
    if (o === sc) return;
    o.ignoreScrollUntil = Date.now() + 300;
    post(o, { type: "scrollTo", fx: m.fx, fy: m.fy });
  });
}

/* ================= Console ================= */
function addLog(sc, m) {
  logs.push({ t: new Date(), name: sc.dev.name, level: m.level, text: m.text });
  if (logs.length > 300) logs.shift();
  const errs = logs.filter((l) => l.level === "error").length, warns = logs.length - errs;
  const b = $("#logBadge");
  b.hidden = !logs.length;
  b.textContent = errs || warns;
  b.className = "badge" + (errs ? "" : " warn");
  if (prefs.tab === "console") renderLogs();
}
function renderLogs() {
  const list = $("#conList");
  $("#conCount").textContent = logs.length ? `${logs.length} message${logs.length > 1 ? "s" : ""}` : "No errors or warnings";
  list.innerHTML = logs.map((l) =>
    `<div class="log ${l.level}"><span class="lt">${l.t.toTimeString().slice(0, 8)}</span>${screens.length > 1 ? `<span class="ls">${esc(l.name)}</span>` : ""}<span>${esc(l.text)}</span></div>`).join("");
  list.scrollTop = list.scrollHeight;
}

/* ================= Screenshot ================= */
async function screenshot() {
  try {
    document.body.classList.add("shooting");
    await new Promise((r) => setTimeout(r, 160));
    const dataUrl = await chrome.tabs.captureVisibleTab({ format: "png" });
    document.body.classList.remove("shooting");
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = dataUrl; });
    const ratio = img.width / window.innerWidth;
    const sr = $("#stage").getBoundingClientRect();
    const tr = (screens.length === 1 ? screens[0].el.rig : $("#row")).getBoundingClientRect();
    const pad = 28;
    const x0 = Math.max(tr.left - pad, sr.left), y0 = Math.max(tr.top - pad, sr.top);
    const x1 = Math.min(tr.right + pad, sr.right), y1 = Math.min(tr.bottom + pad, sr.bottom);
    const cv = document.createElement("canvas");
    cv.width = Math.round((x1 - x0) * ratio); cv.height = Math.round((y1 - y0) * ratio);
    cv.getContext("2d").drawImage(img, x0 * ratio, y0 * ratio, cv.width, cv.height, 0, 0, cv.width, cv.height);
    const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
    const name = (screens.length === 1 ? `${active.dev.name}-${active.w}x${active.h}` : "compare").replace(/[^\w.-]+/g, "_") + ".png";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    let copied = false;
    try { await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]); copied = true; } catch (e) {}
    toast(copied ? "Screenshot saved and copied" : "Screenshot saved");
  } catch (err) {
    document.body.classList.remove("shooting");
    toast("Screenshot failed: " + (err && err.message ? err.message : err), 4000);
  }
}

/* ================= Device list ================= */
function renderChips() {
  const chips = [{ id: "all", label: "All", n: DEVICES.length }, { id: "fav", label: "★", n: favs.size }];
  CATS.forEach((c) => chips.push({ id: c.id, label: c.label, n: DEVICES.filter((d) => d.cat === c.id).length }));
  $("#chips").innerHTML = chips.map((c) => `<button class="chip ${state.cat === c.id ? "active" : ""}" data-cat="${c.id}">${c.label}<small>${c.n}</small></button>`).join("");
}
function renderList() {
  const q = state.q.toLowerCase().trim();
  const items = DEVICES.filter((d) => {
    const inCat = state.cat === "all" || (state.cat === "fav" ? favs.has(d.key) : d.cat === state.cat);
    return inCat && (!q || `${d.name} ${d.w}x${d.h} ${d.w} × ${d.h}`.toLowerCase().includes(q));
  });
  if (!items.length) { $("#list").innerHTML = `<div class="empty">${state.cat === "fav" ? "Star a device to pin it here." : "No devices match."}</div>`; return; }
  let html = "";
  CATS.forEach((c) => {
    const group = items.filter((d) => d.cat === c.id);
    if (!group.length) return;
    if (state.cat === "all" || state.q) html += `<div class="group">${c.label}</div>`;
    group.forEach((d) => {
      const on = favs.has(d.key);
      html += `<div class="item ${active && d.key === active.dev.key ? "active" : ""}" role="button" tabindex="0" data-key="${encodeURIComponent(d.key)}">
        <span class="ic">${svg(d.cat)}</span>
        <span class="txt"><span class="nm">${esc(d.name)}</span><span class="sz">${d.w} × ${d.h} · @${d.dpr}x</span></span>
        <button class="star ${on ? "on" : ""}" title="Favorite">${svg("star", on)}</button></div>`;
    });
  });
  $("#list").innerHTML = html;
}
function markActive() {
  $$(".item").forEach((el) => el.classList.toggle("active", !!active && decodeURIComponent(el.dataset.key) === active.dev.key));
}

/* ================= Prefs UI ================= */
function paintSeg(el) { $$("button", el).forEach((b) => b.classList.toggle("on", b.dataset.v === String(prefs[el.dataset.pref]))); }
function syncPrefUI() {
  $$("[data-pref]").forEach((el) => {
    const k = el.dataset.pref;
    if (el.classList.contains("seg")) paintSeg(el);
    else if (el.type === "checkbox") el.checked = !!prefs[k];
    else el.value = prefs[k];
  });
}
function onPref(k) {
  switch (k) {
    case "uaOn": applyRules().then(() => { layoutAll(); screens.forEach(loadScreen); }); break;
    case "lang": applyRules().then(() => { layoutAll(); toast("Language applied — reloading"); screens.forEach(loadScreen); }); break;
    default: layoutAll();
  }
}
function bindPrefs() {
  $$("[data-pref]").forEach((el) => {
    const k = el.dataset.pref;
    if (el.classList.contains("seg")) el.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { prefs[k] = b.dataset.v; paintSeg(el); save(); onPref(k); } });
    else if (el.type === "checkbox") el.addEventListener("change", () => { prefs[k] = el.checked; save(); onPref(k); });
    else el.addEventListener("change", () => { prefs[k] = el.value; save(); onPref(k); });
  });
  syncPrefUI();
}
function applyTheme() {
  document.documentElement.dataset.theme = prefs.theme;
  $("#theme").innerHTML = `<span data-ico="${prefs.theme === "dark" ? "sun" : "moon"}"></span>`;
  paintIcons($("#theme"));
}
function applySidebar() { $("#app").classList.toggle("collapsed", !prefs.sidebar); setTimeout(layoutAll, 230); }
function setTab(t) {
  prefs.tab = t;
  $$("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === t));
  $$(".panel").forEach((p) => p.classList.toggle("on", p.id === "panel-" + t));
  if (t === "console") renderLogs();
}
let toastT;
function toast(msg, ms = 2200) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), ms);
}

/* ================= Init ================= */
(async function init() {
  paintIcons();
  $("#count").textContent = DEVICES.length;
  DEVICE_OPTIONS = deviceOptions();
  $("#langSel").innerHTML = '<option value="auto">Browser default</option>' + LANGS.map(([c, n]) => `<option value="${c}">${n} — ${c}</option>`).join("");
  $("#geoSel").innerHTML = '<option value="off">Real location</option><option value="denied">Permission denied</option>' + Object.keys(GEO).map((c) => `<option value="${c}">${c}</option>`).join("");

  const stored = await chrome.storage.local.get(["prefs", "favs"]);
  Object.assign(prefs, stored.prefs || {});
  favs = new Set(stored.favs || []);

  const tab = await chrome.tabs.getCurrent();
  state.tabId = tab ? tab.id : null;
  state.url = normalize(new URLSearchParams(location.search).get("url") || "http://localhost:8000/");
  $("#url").value = state.url;

  const defSingle = [{ key: findDevice("iPhone 16 / 15 / 14 Pro").key }];
  screens = hydrate(prefs.compare && prefs.multi && prefs.multi.length ? prefs.multi : prefs.single && prefs.single.length ? prefs.single : defSingle);
  if (prefs.compare && screens.length < 2) prefs.compare = false;
  active = screens[0];

  bindPrefs();
  applyTheme();
  applySidebar();
  setTab(prefs.tab);
  renderChips();
  renderList();
  await applyRules();
  renderStage();

  // device list
  $("#list").addEventListener("click", (e) => {
    const item = e.target.closest(".item");
    if (!item) return;
    const dev = DEVICES.find((d) => d.key === decodeURIComponent(item.dataset.key));
    if (e.target.closest(".star")) {
      favs.has(dev.key) ? favs.delete(dev.key) : favs.add(dev.key);
      save(); renderChips(); renderList();
      return;
    }
    setDevice(active, dev);
  });
  $("#list").addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("item")) { e.preventDefault(); e.target.click(); }
  });
  $("#chips").addEventListener("click", (e) => {
    const c = e.target.closest(".chip");
    if (c) { state.cat = c.dataset.cat; renderChips(); renderList(); }
  });
  $("#search").addEventListener("input", (e) => { state.q = e.target.value; renderList(); });
  $("#tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { setTab(b.dataset.tab); save(); } });
  $("#conClear").addEventListener("click", () => { logs = []; $("#logBadge").hidden = true; renderLogs(); });

  // toolbar
  $("#go").addEventListener("click", go);
  $("#url").addEventListener("keydown", (e) => e.key === "Enter" && go());
  $("#reload").addEventListener("click", reloadAll);
  $("#back").addEventListener("click", () => screens.forEach((s) => post(s, { type: "back" })));
  $("#forward").addEventListener("click", () => screens.forEach((s) => post(s, { type: "forward" })));
  $("#newtab").addEventListener("click", () => state.url && chrome.tabs.create({ url: state.url }));
  $("#rotate").addEventListener("click", () => rotate());
  $("#shot").addEventListener("click", screenshot);
  $("#toggleSidebar").addEventListener("click", () => { prefs.sidebar = !prefs.sidebar; save(); applySidebar(); });
  $("#theme").addEventListener("click", () => { prefs.theme = prefs.theme === "dark" ? "light" : "dark"; save(); applyTheme(); });
  $("#tFrame").addEventListener("click", () => { prefs.frameOn = !prefs.frameOn; save(); layoutAll(); });
  $("#tDetails").addEventListener("click", () => { prefs.detailsOn = !prefs.detailsOn; save(); layoutAll(); });
  $("#tCompare").addEventListener("click", toggleCompare);
  const onSize = () => {
    makeCustom(active);
    active.w = clamp(parseInt($("#w").value, 10) || active.w, 100, 6000);
    active.h = clamp(parseInt($("#h").value, 10) || active.h, 100, 6000);
    layoutAll(); save();
  };
  $("#w").addEventListener("change", onSize);
  $("#h").addEventListener("change", onSize);

  window.addEventListener("resize", layoutAll);
  window.addEventListener("keydown", (e) => {
    if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "r") rotate();
    else if (k === "[") $("#toggleSidebar").click();
    else if (k === "c") toggleCompare();
    else if (k === "s") screenshot();
  });
})();
