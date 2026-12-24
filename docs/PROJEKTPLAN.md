# Projektplan & Agentguide – DFT (Din Fotbollstränare)

Detta dokument sammanfattar varumärket, nuläget, designreglerna, de kommande delarna i bygget samt den långsiktiga tekniska och affärsmässiga färdplanen för **DFT – Din Fotbollstränare**. Syftet är att både utvecklare och framtida AI-agenter direkt ska förstå arkitektur, scope och prioriteringar utan att tappa riktning.

---

## 1. Varumärke & Affärskärna

- **Varumärke:** DFT – Din Fotbollstränare
- **Grundare:** Christer Andersson (utgångspunkt i Göteborg / Västra Götaland, uppdrag i hela Sverige samt internationellt).
- **Kärnpositionering:** Inte en traditionell lokal PT, utan en modern, internationell plattform för spelarutveckling, scouting, tränarutbildning och karriärvägledning.
  - Slogan: **Developing People. Developing Players. Creating Opportunities.**
  - Mantra: **DREAM • REPEAT • ACHIEVE**
  - TikiTaka-motto: *"One Day Better – First as a human being, then as a player"*
- **Unik bakgrund & trovärdighet:**
  - 26 års erfarenhet som rektor inom samtliga skolformer samt arbete med ledarskap, HR och gruppdynamik (*PEOPLE Personal Passion Performance*).
  - Head Instructor inom **TikiTaka Football Development**.
  - **IPSO-certifierad** internationell scout (bl.a. scoutinguppdrag i Nigeria/Lagos & Abuja samt Kamerun).
  - Licensierad **SvFF-tränare**, **Coerver Coach** och utbildad inom elitfys via **Hermelinen Elit Fys TEAM**.
- **Team:** Christer Andersson, Jessica Julin, Jörgen Eriksson.
- **Partners & Social Proof:** TikiTaka Football Development, XRUN, Kappa Team Sverige, ONEGRIP samt klubbshop via Hockeylife och träningsuppdrag (t.ex. Näsets SK).
- **Kärnmetodik:** **SEE → THINK → ACT → reTHINK → LEARN**, kombinerat med fyra grundstenar (**Teknik, Taktik, Fysik, Mental träning**).
- **Kontaktuppgifter:**
  - E-post: `christer@fotbollsanalys.se`
  - Telefon: `+46 73 313 71 30` (primär / WhatsApp) och `+46 708 23 67 10`

---

## 2. Nuläge – Vad som är byggt (Fas 1A: Arkitektur & Startsida)

Projektet följer samma techstack och mappstruktur som `futsalboys/frontend` och är uppsatt som en multi-page React-applikation (ej one-pager):

- **Frontend-stack (`frontend/`):**
  - React 18, TypeScript, Vite 6, React Router DOM 6, `lucide-react`, `@vercel/analytics`.
  - Ren modulär CSS i `frontend/src/styles/global.css` (inga tunga UI-ramverk).
  - Statiska SPA-fallbacks genereras vid build via `frontend/scripts/generate-spa-fallbacks.mjs` + `vercel.json` så att alla routes fungerar direkt vid sidladdning.
- **Färgpalett (CSS-variabler i `global.css`):**
  - DFT Black: `#0B0B0D`
  - DFT Gold: `#C9A34E`
  - DFT Silver: `#BFC3C9`
  - DFT White: `#FFFFFF`
  - DFT Light Grey: `#F4F5F7`
  - DFT Graphite: `#20242A`
- **Tvåspråkighet (i18n):**
  - `frontend/src/context/LanguageContext.tsx` + `frontend/src/i18n/translations.ts`.
  - Svenska (`sv`) är default; växling till engelska (`en`) finns i headern (`SV | EN`).
- **Startsidan (`/`, `frontend/src/pages/HomePage.tsx`):**
  1. **Hero (`HeroSection.tsx`):** Goalway-inspirerad fullskärmskomposition med transparent meny, 3 små överlappande runda foton + credential-rad, tät 3-raders rubrik, kort underrubrik, guldknapp och två förskjutna/asymmetriska glaskort (*Player Development* & *International Scouting*).
  2. **TrustBar (`TrustBar.tsx`):** Nyckelmeriter (`26+ ÅR`, `TIKITAKA`, `IPSO`, `SVFF & COERVER`) och samarbetspartners.
  3. **Välj din väg (`PillarsSection.tsx`):** Ljus, luftig sektion med de 3 huvudpelarna samt rollväljare (*Spelare*, *Förälder*, *Tränare*, *Klubb / Akademi*, *Partner*) som skickar användaren vidare till `/contact?role=...`.
  4. **Metodik (`MethodologySection.tsx`):** Mörk sektion med interaktiv 5-stegsmodell (`SEE → THINK → ACT → reTHINK → LEARN`), de 4 grundstenarna och mottot.
  5. **Teamet (`TeamSection.tsx`):** Ljus sektion med presentation av Christer Andersson, Jessica Julin och Jörgen Eriksson.
  6. **Konverteringsblock (`ContactBanner.tsx`) & `Footer.tsx`:** Direktväg till förfrågan, WhatsApp, telefon och mejl.
- **Låsta routes i `frontend/src/App.tsx`:**
  - `/`, `/development`, `/scouting`, `/education`, `/about`, `/contact`, `/404`.
  - Undersidorna använder just nu `SubpagePlaceholder.tsx` tills startsidan har godkänts av användaren.
- **Bilder:**
  - Verifierade Unsplash-fotbollsfoton ligger centralt i `frontend/src/content/siteContent.ts` för att enkelt kunna bytas till lokala filer i `/public/images/`.
  - Kundens uppladdade originalfiler finns sparade i `frontend/public/images/originals/`.
- **Git & GitHub:**
  - Repot är kopplat till `https://github.com/Raffi02k/dinFotbollsTranare.git` (`main`).

---

## 3. Nästa steg – Vad som byggs nu (Fas 1B: De 5 undersidorna)

Så snart startsidan godkänts ska `SubpagePlaceholder.tsx` ersättas av fem dedikerade sidor i samma rena, kontrastrika designstil (varvat mörkt & ljust):

1. **`/development` – Player Development & Performance**
   - Tjänster för spelare och föräldrar: Individuell fotbollsträning (PT), Duo Training, Small Group, paketupplägg (5, 10 eller 20 pass), DFT Next Level, DFT Academy PRO, målvaktsträning, positionsspecifik elitträning och Individuella utvecklingsplaner (IUP).
   - Prestationsdel: Fotbollsspecifik styrka, snabbhet/explosivitet/reaktion, XRUN-data & fysiska tester, match- & videoanalys (`fotbollsanalys.se`), mental prestationsutveckling och DFT Online.
   - Tydliga CTA:er till `/contact?role=player` eller `/contact?role=parent`.

2. **`/scouting` – International Scouting & Player Pathway**
   - Nationell och internationell scouting (IPSO-certifiering, teamet med Christer, Jessica Julin & Jörgen Eriksson, internationella uppdrag i bl.a. Afrika och Europa).
   - Professionella Player Cards, spelaranalys, scoutingrapporter, scoutinguppdrag från klubbar, internationella scoutingevent samt akademi- och klubbsamarbeten.
   - Player Pathway: Karriärvägledning, mentorskap, individuell karriärplanering, Club Trials och Player Placement.

3. **`/education` – Football Education & Camps**
   - För tränare, lag, föreningar och akademier: Tränar- och ledarutbildningar (SvFF, Coerver, TikiTaka, DFT:s pedagogik), workshops & föreläsningar, ledarskap, gruppdynamik och föreningsutveckling.
   - Camper & Clinics: Fotbollscamper, Specialist Clinics, Elitcamper, positionsspecifika camper och internationella event.

4. **`/about` – Teamet, Filosofin & Partners**
   - Fördjupad presentation av Christer Andersson (26 år som rektor, HR/gruppdynamik, fotbollsmeriter), Jessica Julin och Jörgen Eriksson.
   - Komplett genomgång av utvecklingsmodellen `SEE → THINK → ACT → reTHINK → LEARN`, värdegrunden (*Excellence, Passion, Development, Innovation, Intelligence, Performance, Integrity, Opportunity*), samarbetspartners (TikiTaka, XRUN, Kappa, ONEGRIP, Hockeylife, Näsets SK) samt plats för redaktionellt innehåll / *DFT – Beyond the Game*.

5. **`/contact` – Målgruppsanpassat formulär & E-postflöde**
   - Läser `?role=` (`player`, `parent`, `coach`, `club`, `partner`) och anpassar formulärfälten efter målgrupp (t.ex. spelarens ålder & ort för spelare/förälder, förening/uppdragstyp för klubb/scouting).
   - Direktknappar för telefon (`+46 73 313 71 30` / `+46 708 23 67 10`), mejl (`christer@fotbollsanalys.se`) och WhatsApp.
   - **Backend-arkitektur:** Följ mönstret i `docs/MAIL_FORMULAR.MD` (Vercel Serverless Python `/api/...` med Resend HTML-mail + automatisk fallback till Web3Forms).

---

## 4. Design- & Arbetsregler för framtida agenter

- **Scope-disciplin:** Behåll de 4–5 menyvalen i toppnavigeringen och de 6 låsta routesen. Lägg inte till extra toppmenyer från Christers 8-kategoriers PDF i onödan – samla undertjänsterna logiskt under `/development`, `/scouting`, `/education` och `/about`.
- **Visuell återhållsamhet (Goalway-principen):**
  - Minska textmassa kraftigt – korta, vassa rubriker och max 2–3 rader brödtext per kort/block.
  - Generöst med luft (whitespace) och hög kontrast.
  - **Inga AI-klyschor:** Inga blinkande statusprickar, inga neonkanter eller överarbetade glow-effekter, inga onödiga ikoner i färgade boxar.
- **Mörkt + Ljust i balans:** Använd `#0B0B0D` / `#20242A` för Hero, metodik och CTA-sektioner, och `#FFFFFF` / `#F4F5F7` för tjänste- och teamsektioner så att sidan känns lättläst för föräldrar och spelare.
- **i18n-krav:** All ny text måste läggas in för både `sv` och `en` i `translations.ts` (och `siteContent.ts` där datadrivet).
- **Bildhantering:** Byt ut Unsplash-länkarna i `siteContent.ts` så snart Christer levererar högupplösta originalfoton (actionbilder, coaching, lag & rena porträtt) och partnerloggor i `frontend/public/images/`. Säkerställ alltid publiceringsrätt för bilder på minderåriga spelare.

---

## 5. Framtida planer (Fas 2 / Långsiktig plattform inför 2027)

Strukturen är förberedd för att kunna växa successivt utan ombyggnad till ett komplett digitalt ekosystem:

1. **Backend & E-post (`api/` + `vercel.json`):** Införa Vercel Serverless Python (`/api/contact` m.fl.) med Resend och Web3Forms-fallback enligt `docs/MAIL_FORMULAR.MD`.
2. **Bokning & Betalning:** Onlinebokning och betalning för individuella pass, 5/10/20-passpaket, camper och clinics.
3. **Digital Spelarportal (Inloggning):** Behörighetsstyrd portal med Individuella Utvecklingsplaner (IUP), digitala träningsprogram (`DFT Online`) och match-/prestationsanalyser (koppling mot XRUN & video).
4. **Scoutingdatabas & Digitala Player Cards:** Behörighetsstyrd databas för klubbar, agenter och scouter med filtrerbara spelarprofiler och rapporter.
5. **Digital Tränarutbildning & Media:** Utbildningsmoduler för föreningar samt redaktionell nav för podcasten *DFT – Beyond the Game*, artiklar, nyheter och spelarberättelser.
