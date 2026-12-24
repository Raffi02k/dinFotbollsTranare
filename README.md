# DFT – Din Fotbollstränare

Officiell webbplats och utvecklingsplattform för **Din Fotbollstränare (DFT)** – drivet av Christer Andersson (Göteborg / Västra Götaland, med uppdrag nationellt och internationellt).

> **Developing People. Developing Players. Creating Opportunities.**  
> `DREAM • REPEAT • ACHIEVE`

---

## Projektstruktur

```text
dinfotboll/
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── public/
│   │   ├── favicon.svg
│   │   └── images/originals/      # Uppladdade originalbilder från kund
│   ├── scripts/
│   │   └── generate-spa-fallbacks.mjs  # Genererar statiska HTML-fallbacks för alla routes
│   └── src/
│       ├── main.tsx
│       ├── App.tsx                # Multi-page routing
│       ├── components/            # Header, Footer, Layout & sektioner
│       ├── content/
│       │   └── siteContent.ts     # Central varumärkesdata & bildlänkar
│       ├── context/
│       │   └── LanguageContext.tsx
│       ├── i18n/
│       │   ├── translations.ts    # Tvåspråkigt innehåll startsida & layout (SV / EN)
│       │   └── pagesTranslations.ts # Tvåspråkigt innehåll för alla undersidor
│       ├── pages/
│       │   ├── HomePage.tsx
│       │   ├── DevelopmentPage.tsx
│       │   ├── ScoutingPage.tsx
│       │   ├── EducationPage.tsx
│       │   ├── AboutPage.tsx
│       │   ├── ContactPage.tsx
│       │   └── NotFoundPage.tsx
│       └── styles/
│           └── global.css         # DFT Black, Gold, Silver, Light Grey & Graphite
├── docs/
│   ├── PROJEKTPLAN.md             # Agentguide, nuläge, Fas 1B-spec & 2027-roadmap
│   └── MAIL_FORMULAR.MD           # E-post- & formulärarkitektur (Resend + Web3Forms)
└── vercel.json                    # Vercel build- & rewrite-konfiguration
```

---

## Tech Stack

- **Frontend:** React 18, TypeScript 5, Vite 6, React Router DOM 6
- **Ikoner & Analys:** `lucide-react`, `@vercel/analytics`
- **Styling:** Ren CSS med custom properties i `frontend/src/styles/global.css`
- **i18n:** Egen `LanguageContext` (`sv` som default, växlingsbar till `en` via `SV | EN` i headern)

---

## Kom igång lokalt

Kräver Node.js (testad med v22) och npm.

```bash
cd frontend
npm install
npm run dev
```

Dev-servern startar på `http://127.0.0.1:5176/` (konfigurerad med IPv4-bindning i `frontend/vite.config.ts`).

### Bygga för produktion

```bash
cd frontend
npm run build
```

Detta kör TypeScript-kontroll (`tsc`), bygger produktionsbundlen med Vite (`vite build`) och skapar statiska route-fallbacks i `frontend/dist/` via `scripts/generate-spa-fallbacks.mjs`.

För att förhandsvisa produktionsbygget lokalt:

```bash
cd frontend
npm run preview
```

---

## Sidor & Routing

| Route | Syfte |
| --- | --- |
| `/` | Startsida (Hero, partners/meriter, 3 pelare, metodiken `SEE → THINK → ACT → reTHINK → LEARN`, team & kontakt-CTA) |
| `/development` | Player Development & Performance |
| `/scouting` | International Scouting & Player Pathway |
| `/education` | Football Education & Camps |
| `/about` | Teamet (Christer Andersson, Jessica Julin, Jörgen Eriksson) & metodiken |
| `/contact` | Målgruppsanpassat kontakt- och bokningsformulär |
| `/404` | Anpassad 404-sida |

---

## Byta bilder

Alla demo-bilder (verifierade Unsplash-fotbollsfoton) ligger samlade under `siteConfig.images` i `frontend/src/content/siteContent.ts`. För att ersätta med kundens färdiga högupplösta foton, lägg bilderna i `frontend/public/images/` och byt ut respektive URL till t.ex. `'/images/hero-action.jpg'`.

---

## Dokumentation & Plan

- Läs [docs/PROJEKTPLAN.md](docs/PROJEKTPLAN.md) för nuläge, designregler, kommande undersidor och långsiktig roadmap.
- Läs [docs/MAIL_FORMULAR.MD](docs/MAIL_FORMULAR.MD) för referensarkitektur gällande formulärutskick via Resend + Web3Forms.
