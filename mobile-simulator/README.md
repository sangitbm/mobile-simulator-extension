# Mobile Simulator v3

Click the toolbar icon on any page (or right-click → "Open page/link in Mobile Simulator").

## What is emulated
| Feature | How |
|---|---|
| Viewport size, rotate, drag-resize | iframe at CSS-pixel size |
| Touch | mouse → `touchstart/move/end`, drag-to-scroll + momentum, touch cursor, `ontouchstart`, `maxTouchPoints` |
| User-Agent | request header **and** `navigator.userAgent/platform/vendor/userAgentData` |
| Pixel ratio | `devicePixelRatio`, `resolution` / `-webkit-min-device-pixel-ratio` media queries |
| Dark mode / reduced motion | `prefers-*` media queries in same-origin CSS + `matchMedia` |
| hover / pointer | `(hover: none)`, `(pointer: coarse)` media queries |
| `<meta viewport>` | pages without it lay out at 980px and scale down, like a phone |
| Browser UI | iOS Safari / Android Chrome status + address bars shrink the viewport |
| Language | `navigator.language(s)` + `Accept-Language` header (Django i18n) |
| Geolocation | preset cities or "denied" |
| Compare mode | up to 5 devices, synced scroll + navigation |
| Console | JS errors, failed resources, fetch/XHR 4xx/5xx from every device |
| Screenshot | framed PNG, saved + copied |

## Known limits
- Cross-origin stylesheets (CDN CSS) can't be rewritten, so `prefers-color-scheme` inside them follows your real OS.
- No network throttling, CPU throttling or real multi-touch/pinch (use Chrome DevTools for those).
- The server-side User-Agent / Accept-Language header is one per tab; in compare mode it comes from screen 1.
- `env(safe-area-inset-*)` is not emulated (guides are visual only).
- Pages that frame-bust with JavaScript may still refuse to load in a frame.
