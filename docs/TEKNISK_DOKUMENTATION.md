# Teknisk Dokumentation – DFT (Din Fotbollstränare)

Denna fil innehåller den tekniska översikten, projektstrukturen, byggflödet och driftguiden för webbapplikationen **DFT – Din Fotbollstränare**.

För en översikt av själva projektet, verksamheten och bildgenomgång av hemsidan, se [README.md](../README.md).

---

## Projektstruktur

```text
dinfotboll/
├── frontend/
│   ├── index.html                        # HTML-skal, Google Fonts, favicon & Open Graph-taggar
│   ├── package.json
│   ├── tsconfig.json
│   ├── vercel.json                       # Vercel-konfiguration vid Root Directory = frontend
│   ├── vite.config.ts                    # Dev-server på http://127.0.0.1:5176/
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── og-preview.jpg                # 1200x630 Open Graph-bild för delning (WhatsApp/socialt)
│   │   └── images/originals/             # Kundens logotyper (dftllogo.png m.fl.) & originalporträtt
│   ├── scripts/
│   │   └── generate-spa-fallbacks.mjs    # Genererar statiska HTML-fallbacks för alla routes i dist/
│   └── src/
│       ├── main.tsx
│       ├── App.tsx                       # Multi-page routing (React Router DOM)
│       ├── components/
│       │   ├── ContactBanner.tsx         # Avslutande CTA-sektion & partnerkort på alla sidor
│       │   ├── CookieModal.tsx           # Cookie-inställningar (localStorage)
│       │   ├── FlipText.tsx              # Delad komponent för vertikal text-flip på länkar
│       │   ├── Footer.tsx                # Matt guldfoter med logotypmedalj & navigering
│       │   ├── FounderSpread.tsx         # Delad presentation av Christer Andersson + meriter
│       │   ├── Header.tsx                # Responsiv meny med DFT-logga & animerad SV/EN-växlare
│       │   ├── HeroSection.tsx           # Fullskärmshero med nattfotografi
│       │   ├── Layout.tsx                # Gemensam sidram (Header, main, Footer, CookieModal)
│       │   ├── ManifestoSection.tsx      # Redaktionellt manifest, bilddiptyk & nyckeltal
│       │   ├── MethodologySection.tsx    # Interaktiv 5-stegsmodell (SEE–THINK–ACT–reTHINK–LEARN)
│       │   ├── PageMeta.tsx              # Dynamisk titel, description & canonical per route
│       │   ├── PageTransition.tsx        # Mjuk sidövergång vid route-byte
│       │   ├── PillarsSection.tsx        # Interaktiv pelarlista med live bildförhandsvisning
│       │   ├── ScrollToTop.tsx
│       │   ├── SubpageHero.tsx           # Gemensam sidtopp för undersidor
│       │   └── TeamSection.tsx           # Team-sektion på startsidan
│       ├── content/
│       │   └── siteContent.ts            # Varumärkesdata, partnerkort, team & bild-URL:er
│       ├── context/
│       │   └── LanguageContext.tsx       # React Context för språkbyte (sv | en)
│       ├── i18n/
│       │   ├── translations.ts           # Tvåspråkigt innehåll för startsida, layout & modaler
│       │   └── pagesTranslations.ts      # Tvåspråkigt innehåll för alla undersidor
│       ├── pages/
│       │   ├── HomePage.tsx
│       │   ├── DevelopmentPage.tsx
│       │   ├── ScoutingPage.tsx
│       │   ├── EducationPage.tsx
│       │   ├── AboutPage.tsx
│       │   ├── ContactPage.tsx           # Målgruppsanpassat formulär + anpassad dropdown
│       │   └── NotFoundPage.tsx
│       └── styles/
│           └── global.css                # Designsystem (DFT Black, Gold, Silver, Light Grey & Graphite)
├── docs/
│   ├── images/                           # Skärmdumpar som visas i README.md
│   ├── MAIL_FORMULAR.MD                  # E-post- & formulärarkitektur (Resend + Web3Forms)
│   ├── PROJEKTPLAN.md                    # Agentguide, designregler & långsiktig 2027-roadmap
│   └── TEKNISK_DOKUMENTATION.md          # Denna tekniska dokumentation
└── vercel.json                           # Fallback-konfiguration för Vercel från repots rot
```

---

## Tech Stack

- **Frontend:** React 18, TypeScript 5, Vite 6, React Router DOM 6
- **Ikoner & Analys:** `lucide-react`, `@vercel/analytics`
- **Typografi:** `Barlow Condensed`, `Plus Jakarta Sans`, `Geist Mono` (via Google Fonts)
- **Styling:** Ren CSS med custom properties i [`frontend/src/styles/global.css`](../frontend/src/styles/global.css)
- **i18n:** Egen [`LanguageContext.tsx`](../frontend/src/context/LanguageContext.tsx) (`sv` som default, växlingsbar till `en` via `SV | EN` i headern med glidande guldreglage)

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

Kommandot kör i ordning:
1. `tsc` – fullständig TypeScript-typkontroll (`strict`, `noUnusedLocals`, `noUnusedParameters`)
2. `vite build` – bygger produktionsbundlen i `frontend/dist/`
3. `node scripts/generate-spa-fallbacks.mjs` – skapar statiska HTML-fallbacks för varje route (`development`, `scouting`, `education`, `about`, `contact`, `404`) så direktladdning av undersidor alltid fungerar utan 404 samt bär med `og:image`-metadata vid länkdelning.

Förhandsvisa produktionsbygget lokalt:

```bash
cd frontend
npm run preview
```

---

## Sidor & Routing

| Route | Fil | Syfte |
| --- | --- | --- |
| `/` | `HomePage.tsx` | Startsida (Hero, manifest & meriter, 3 pelare, metodiken `SEE → THINK → ACT → reTHINK → LEARN`, team & kontakt-CTA) |
| `/development` | `DevelopmentPage.tsx` | Player Development & Performance (träningsformer med bilder, XRUN/videoanalys & paket 5/10/20 pass) |
| `/scouting` | `ScoutingPage.tsx` | International Scouting & Player Pathway (IPSO-uppdrag, 4-stegs Player Pathway & scoutingteamet) |
| `/education` | `EducationPage.tsx` | Football Education & Camps (pedagogik, tränarutbildning, föreningar & specialistcamper) |
| `/about` | `AboutPage.tsx` | Om DFT (Christer Anderssons dossier, Jessica & Jörgen, värdegrundsmatris, partners & podcast) |
| `/contact` | `ContactPage.tsx` | Målgruppsanpassat boknings- & intresseformulär (`?role=` & `?topic=`) |
| `/integritet` | `PrivacyPage.tsx` | Integritetspolicy, GDPR & vårdnadshavares samtycke (`SV / EN`) |
| `/tillganglighet` | `AccessibilityPage.tsx` | Digital tillgänglighetsredogörelse enligt WCAG 2.1 AA (`SV / EN`) |
| `/faq` | `FaqPage.tsx` | Vanliga frågor om träning, paket, metodik, scouting & föreningar (`SV / EN`) |
| `/404` | `NotFoundPage.tsx` | Anpassad 404-sida |

---

## Driftsättning på Vercel

Projektet är anpassat för Vercel på två sätt:
- **Root Directory = `frontend` (rekommenderas):** [`frontend/vercel.json`](../frontend/vercel.json) kör `npm run build`, publicerar `dist` och rewritar alla rutter till `/index.html`.
- **Root Directory = `.` (repots rot):** [`vercel.json`](../vercel.json) kontrollerar om mappen `frontend/` finns innan bygget körs och pekar ut `frontend/dist`.

---

## Byta bilder & logotyper

Samtliga bildreferenser (verifierade fotbollsfoton samt lokala originalfiler under `/images/originals/`) är samlade på ett enda ställe i [`frontend/src/content/siteContent.ts`](../frontend/src/content/siteContent.ts).

- Lägg nya högupplösta fotografier i `frontend/public/images/` (t.ex. `'/images/hero-action.jpg'`) och uppdatera motsvarande nyckel under `siteConfig.images` eller `siteConfig.partners`.
- Open Graph-bilden för länkdelning ligger på `frontend/public/og-preview.jpg` (1200×630 JPEG) och refereras i [`frontend/index.html`](../frontend/index.html).

---

## Övrig dokumentation i `docs/`

- [`docs/PROJEKTPLAN.md`](PROJEKTPLAN.md) – Varumärkesstrategi, scope-regler och långsiktig roadmap (inkl. spelarportal & scoutingdatabas).
- [`docs/MAIL_FORMULAR.MD`](MAIL_FORMULAR.MD) – Referensarkitektur för serverlös e-postutskick via Resend + Web3Forms fallback.
