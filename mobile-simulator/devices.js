/* Device database. Sizes are CSS pixels (portrait unless noted). */
const IOS = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const IPAD = "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const AND = (m) => `Mozilla/5.0 (Linux; Android 14; ${m}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36`;
const ANDTAB = (m) => `Mozilla/5.0 (Linux; Android 14; ${m}) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36`;
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
const WIN = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
const TVUA = "Mozilla/5.0 (SMART-TV; Linux; Tizen 7.0) AppleWebKit/537.36 (KHTML, like Gecko) 94.0.4606.31/7.0 TV Safari/537.36";

const NAVPLAT = {
  ios: (u) => (/iPad/.test(u) ? "iPad" : "iPhone"),
  android: "Linux armv81",
  mac: "MacIntel",
  win: "Win32",
  tv: "Linux armv7l",
};
function platformOf(dev) {
  const u = dev.ua || "";
  if (/iPhone|iPad/.test(u)) return "ios";
  if (/Android/.test(u)) return "android";
  if (/Macintosh/.test(u)) return "mac";
  if (/Windows/.test(u)) return "win";
  if (/SMART-TV/.test(u)) return "tv";
  return null;
}

const CATS = [
  { id: "phone",      label: "Phones",         def: { bezel: 12, radius: 46, dpr: 3 } },
  { id: "foldable",   label: "Foldables",      def: { bezel: 12, radius: 32, dpr: 2.625 } },
  { id: "tablet",     label: "Tablets",        def: { bezel: 18, radius: 30, dpr: 2 } },
  { id: "laptop",     label: "Laptops",        def: { bezel: 14, radius: 16, dpr: 1, acc: "laptop" } },
  { id: "desktop",    label: "Desktops",       def: { bezel: 10, radius: 12, dpr: 1, acc: "monitor" } },
  { id: "tv",         label: "TVs & Displays", def: { bezel: 8,  radius: 8,  dpr: 1, acc: "tv" } },
  { id: "watch",      label: "Watches",        def: { bezel: 10, radius: 48, dpr: 2 } },
  { id: "breakpoint", label: "Breakpoints",    def: { bezel: 4,  radius: 8,  dpr: 1 } },
];

const raw = [];
const add = (cat, name, w, h, o = {}) => raw.push({ cat, name, w, h, ...o });

// Phones — Apple
add("phone", "iPhone 17 Pro Max", 440, 956, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 17 Pro", 402, 874, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 17", 402, 874, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone Air", 420, 912, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 16 Pro Max", 440, 956, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 16 Pro", 402, 874, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 16 Plus / 15 Plus", 430, 932, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 16 / 15 / 14 Pro", 393, 852, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 14 Pro Max", 430, 932, { f: "island", home: 1, ua: IOS });
add("phone", "iPhone 14 Plus", 428, 926, { f: "notch", home: 1, ua: IOS });
add("phone", "iPhone 14 / 13 / 12", 390, 844, { f: "notch", home: 1, ua: IOS });
add("phone", "iPhone 13 mini / 12 mini", 375, 812, { f: "notch", home: 1, ua: IOS });
add("phone", "iPhone 11 Pro Max / XS Max", 414, 896, { f: "notch", home: 1, ua: IOS });
add("phone", "iPhone 11 / XR", 414, 896, { f: "notch", home: 1, ua: IOS, dpr: 2 });
add("phone", "iPhone X / XS / 11 Pro", 375, 812, { f: "notch", home: 1, ua: IOS });
add("phone", "iPhone SE (2nd / 3rd gen)", 375, 667, { bezel: 18, radius: 34, ua: IOS, dpr: 2 });
add("phone", "iPhone 8 Plus", 414, 736, { bezel: 18, radius: 34, ua: IOS });
add("phone", "iPhone 5 / SE (1st gen)", 320, 568, { bezel: 18, radius: 30, ua: IOS, dpr: 2 });
add("phone", "iPhone 4", 320, 480, { bezel: 18, radius: 30, ua: IOS, dpr: 2 });
// Phones — Google
add("phone", "Pixel 9 Pro XL / 8 Pro", 448, 998, { f: "punch", ua: AND("Pixel 9 Pro XL"), dpr: 2.625 });
add("phone", "Pixel 9 / 9 Pro / 8 / 7", 412, 915, { f: "punch", ua: AND("Pixel 9"), dpr: 2.625 });
add("phone", "Pixel 5", 393, 851, { f: "punch", ua: AND("Pixel 5"), dpr: 2.75 });
add("phone", "Pixel 4 XL", 412, 869, { bezel: 14, radius: 34, ua: AND("Pixel 4 XL"), dpr: 3.5 });
// Phones — Samsung
add("phone", "Galaxy S25 Ultra / S24 Ultra", 412, 891, { f: "punch", ua: AND("SM-S938B"), dpr: 3.5 });
add("phone", "Galaxy S25 / S24", 384, 832, { f: "punch", ua: AND("SM-S931B"), dpr: 2.8 });
add("phone", "Galaxy S23", 360, 780, { f: "punch", ua: AND("SM-S911B") });
add("phone", "Galaxy S22 / S21", 360, 800, { f: "punch", ua: AND("SM-S901B") });
add("phone", "Galaxy A54", 412, 915, { f: "punch", ua: AND("SM-A546B"), dpr: 2.6 });
add("phone", "Galaxy S8", 360, 740, { bezel: 14, radius: 36, ua: AND("SM-G950F"), dpr: 4 });
add("phone", "Galaxy S5", 360, 640, { bezel: 18, radius: 26, ua: AND("SM-G900F") });
// Phones — generic
add("phone", "Android large", 412, 915, { f: "punch", ua: AND("Android"), dpr: 2.625 });
add("phone", "Android medium", 360, 800, { f: "punch", ua: AND("Android") });
add("phone", "Android small", 360, 640, { bezel: 16, radius: 24, ua: AND("Android"), dpr: 2 });

// Foldables
add("foldable", "Galaxy Z Fold 6 — folded", 344, 882, { f: "punch", ua: AND("SM-F956B") });
add("foldable", "Galaxy Z Fold 6 — unfolded", 707, 823, { radius: 26, ua: ANDTAB("SM-F956B") });
add("foldable", "Galaxy Z Flip — open", 412, 914, { f: "punch", ua: AND("SM-F741B") });
add("foldable", "Pixel Fold — folded", 411, 797, { f: "punch", ua: AND("Pixel Fold") });
add("foldable", "Pixel Fold — unfolded", 701, 841, { radius: 26, ua: ANDTAB("Pixel Fold") });
add("foldable", "Surface Duo (single screen)", 540, 720, { radius: 18, ua: AND("Surface Duo"), dpr: 2.5 });
add("foldable", "Galaxy Fold (2019) — folded", 280, 653, { bezel: 14, radius: 24, ua: AND("SM-F900F"), dpr: 3 });

// Tablets
add("tablet", "iPad Pro 13\" (M4)", 1032, 1376, { ua: IPAD });
add("tablet", "iPad Pro 12.9\"", 1024, 1366, { ua: IPAD });
add("tablet", "iPad Pro 11\" (M4)", 834, 1210, { ua: IPAD });
add("tablet", "iPad Pro 11\" (older)", 834, 1194, { ua: IPAD });
add("tablet", "iPad Air 11\" / iPad 10th gen", 820, 1180, { ua: IPAD });
add("tablet", "iPad 9th gen", 810, 1080, { ua: IPAD });
add("tablet", "iPad mini", 744, 1133, { ua: IPAD });
add("tablet", "iPad 9.7\" (classic)", 768, 1024, { bezel: 22, ua: IPAD });
add("tablet", "Galaxy Tab S9", 800, 1280, { ua: ANDTAB("SM-X710") });
add("tablet", "Pixel Tablet", 800, 1280, { ua: ANDTAB("Pixel Tablet") });
add("tablet", "Surface Pro", 912, 1368, { radius: 20, ua: WIN });
add("tablet", "Kindle Fire 7", 600, 1024, { bezel: 20, radius: 22, ua: ANDTAB("KFTHWI"), dpr: 1.5 });
add("tablet", "Nexus 7", 600, 960, { bezel: 20, radius: 22, ua: ANDTAB("Nexus 7") });

// Laptops
add("laptop", "MacBook Pro 16\"", 1728, 1117, { ua: MAC, dpr: 2 });
add("laptop", "MacBook Pro 14\"", 1512, 982, { ua: MAC, dpr: 2 });
add("laptop", "MacBook Air 15\"", 1710, 1112, { ua: MAC, dpr: 2 });
add("laptop", "MacBook Air 13\"", 1470, 956, { ua: MAC, dpr: 2 });
add("laptop", "MacBook Air 13\" (older)", 1440, 900, { ua: MAC, dpr: 2 });
add("laptop", "Surface Laptop 13.5\"", 1504, 1002, { ua: WIN, dpr: 2 });
add("laptop", "Windows laptop FHD @125%", 1536, 864, { ua: WIN, dpr: 1.25 });
add("laptop", "Laptop 1920 × 1080", 1920, 1080, { ua: WIN });
add("laptop", "Laptop 1440 × 900", 1440, 900, { ua: WIN });
add("laptop", "Laptop 1366 × 768", 1366, 768, { ua: WIN });
add("laptop", "Laptop 1280 × 800", 1280, 800, { ua: WIN });

// Desktops
add("desktop", "Ultrawide 5120 × 1440", 5120, 1440, { ua: WIN });
add("desktop", "Pro Display XDR", 3008, 1692, { ua: MAC, dpr: 2 });
add("desktop", "4K UHD 3840 × 2160", 3840, 2160, { ua: WIN });
add("desktop", "iMac 24\"", 2240, 1260, { ua: MAC, dpr: 2 });
add("desktop", "Ultrawide 3440 × 1440", 3440, 1440, { ua: WIN });
add("desktop", "Studio Display / QHD", 2560, 1440, { ua: MAC, dpr: 2 });
add("desktop", "Full HD 1920 × 1080", 1920, 1080, { ua: WIN });
add("desktop", "HD 1280 × 720", 1280, 720, { ua: WIN });
add("desktop", "XGA 1024 × 768", 1024, 768, { ua: WIN });

// TVs & smart displays
add("tv", "4K TV (3840 × 2160)", 3840, 2160, { ua: TVUA });
add("tv", "Smart TV Full HD", 1920, 1080, { ua: TVUA });
add("tv", "Smart TV HD", 1280, 720, { ua: TVUA });
add("tv", "Nest Hub Max", 1280, 800, { acc: "none", bezel: 14, radius: 18, ua: ANDTAB("Nest Hub Max") });
add("tv", "Nest Hub", 1024, 600, { acc: "none", bezel: 14, radius: 18, ua: ANDTAB("Nest Hub") });

// Watches
add("watch", "Apple Watch Ultra 49mm", 205, 251, { bezel: 8, radius: 46, ua: IOS });
add("watch", "Apple Watch Series 10 46mm", 208, 248, { bezel: 8, radius: 44, ua: IOS });
add("watch", "Apple Watch Series 10 42mm", 187, 223, { bezel: 8, radius: 40, ua: IOS });
add("watch", "Apple Watch Series 9 45mm", 198, 242, { bezel: 8, radius: 44, ua: IOS });
add("watch", "Apple Watch Series 9 41mm", 176, 215, { bezel: 8, radius: 40, ua: IOS });
add("watch", "Round watch 454 × 454", 454, 454, { round: 1, bezel: 12, ua: AND("Wear OS") });
add("watch", "Round watch 360 × 360", 360, 360, { round: 1, bezel: 12, ua: AND("Wear OS") });

// Breakpoints
add("breakpoint", "Responsive (drag to resize)", 480, 800, { dpr: 2 });
[
  [320, "Small phone"], [360, "Common Android"], [375, "Common iPhone"], [414, "Large phone"],
  [480, "XS"], [576, "Bootstrap sm"], [640, "Tailwind sm"], [768, "md · tablet"],
  [992, "Bootstrap lg"], [1024, "Tailwind lg"], [1200, "Bootstrap xl"], [1280, "Tailwind xl"],
  [1400, "Bootstrap xxl"], [1536, "Tailwind 2xl"],
].forEach(([w, label]) => add("breakpoint", `${w}px — ${label}`, w, w >= 1024 ? 720 : 800, { dpr: w <= 768 ? 2 : 1 }));

const DEVICES = raw.map((d) => {
  const def = CATS.find((c) => c.id === d.cat).def;
  const dev = { ...def, ...d };
  dev.key = `${dev.name}|${dev.w}x${dev.h}`;
  return dev;
});
const findDevice = (name) => DEVICES.find((d) => d.name === name);
