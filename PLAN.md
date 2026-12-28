# Redesign plan
Stack unchanged: static site, hash routing, plain JS, localStorage (`aswan-route-v2`, backward compatible). Added only Leaflet 1.9.4 (CDN), qrcode-generator, jsQR, Google Fonts.

| File | Role |
|---|---|
| index.html | shell, CDN links |
| css/style.css | design system, mobile + desktop (>=900px two columns) |
| illustrations.js | inline SVG icons and illustrations (Aswan, station, Nubian door, Philae, frieze) |
| data.js | 12 stops, bilingual text, hidden internal fields |
| i18n.js | EN/AR strings and aria-labels |
| app.js | views, router, maps, sign-up sheet, wallet, game |
| check.js | triangle detector, receipt parsing (unchanged) |

Task map: 1 sign-up sheet (`sheetHtml`, `afterAuth`); 2 team mode (`S.team`, `?team=1`); 3 maps (`mapPanel`, `panzoom`, `initLive`); 4 `vNode`; 5 `vHome`; 6 `vGame`; 7 `vWallet`; 8 `vEnd`; 9 `vDesk`; 10 illustrations.js.
