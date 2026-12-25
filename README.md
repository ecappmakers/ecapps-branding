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

## Illustrations

Pictures for empty lists, errors, sign-in pages and product scenes, in `illustrations/`. They follow light and dark mode and the product's colour. How they are drawn: `illustrations/STYLE.md`.

```ts
import { nothingHereYet } from '@ecappmakers/branding/src/illustrations';
// nothingHereYet.svg from about 160 px wide, nothingHereYet.small below that
```

Use this path, with `/src/`: the apps' Dockerfiles copy only `src`. Load `src/illustrations/illustrations.css` once for dark mode and product colours, and put `data-ec-art="store"` around a picture to colour it for a product. An app only gets the pictures it imports. The main entry doesn't contain them.
