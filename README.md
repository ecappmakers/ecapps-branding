# 🎨 EC Apps Central Branding & Design Authority (`ecapps-branding`)

> **Repository:** `ecapps-branding`  
> **Authority:** K.A.R.E.N. (Frontend UX) & V.I.S.I.O.N. (System Design)  
> **Purpose:** Single Source of Truth (SSOT) for all corporate logos, brand icons, color tokens, and typography definitions used across the 12 canonical EC App Makers applications.

---

## 🏛️ Brand Directory & Standards

1. **Vector SVGs First:** All official brand logos must be maintained in pristine vector SVG format for crisp rendering from 16px favicons to 4K displays.
2. **Standard Color Tokens:** Theme variables defined in [tokens/branding_tokens.json](file:///tokens/branding_tokens.json) synchronize into `ecframework/frontend/architect-ui` and client apps.
3. **Typography Invariants:** Inter & Outfit sans-serif fonts standard across the product ecosystem.

---

## MasterFlow: one blue, one cap (not in the apps yet)

`tokens/branding_tokens.json` has `masterflow.one_blue`: `color` on light pages, `dark_color` on dark ones, each with the text colour that goes on it. The older MasterFlow colours stay until the apps have changed over. The cap is the one of its Android app; the website takes the same one from `icons/masterflow/`.

`logos/masterflow-proposal/` holds a redrawn cap without the M for web and Android. It is not in use and needs the owner's yes.

---

## Illustrations

Pictures for empty lists, errors, sign-in pages and product scenes, in `illustrations/`. They follow light and dark mode and the product's colour. How they are drawn: `illustrations/STYLE.md`.

```ts
import { nothingHereYet } from '@ecappmakers/branding/src/illustrations';
// nothingHereYet.svg from about 160 px wide, nothingHereYet.small below that
```

Use this path, with `/src/`: the apps' Dockerfiles copy only `src`. Load `src/illustrations/illustrations.css` once for dark mode and product colours, and put `data-ec-art="store"` around a picture to colour it for a product. An app only gets the pictures it imports. The main entry doesn't contain them.

---

## Tab and home-screen icons

One folder per product in `icons/`, ready to copy: `icon.svg` for the tab, `favicon.ico`, PNGs in 16, 32, 48, 192 and 512 px, `apple-touch-icon.png` (180 px), two maskable icons for Android's home screen, `manifest.json` and the lines for the page head in `head.html`. POS also has `windows.ico`.

They show the marks the products already have. The drawings are in `icons/source/`; names, colours and start pages are in `icons/list.json`. After a change there run `npm run icons`. It uses the Edge or Chrome of the PC and no package, and it stops if a mark would be cut off on a round home-screen icon. Commit what it makes.

Friends Electricals and the studio have only a bitmap logo, so they have no `icon.svg`; their tab uses the 32 px PNG.

`"small": true` in `list.json` takes `icons/source/<product>-small.svg` for 16 and 32 px. No product uses it yet; a drawing for the studio is ready and waits for the owner's yes.
