import { Locale } from './translations';

export interface LegalOverviewItem {
  label: string;
  value: string;
}

export interface LegalDetailItem {
  tag: string;
  title: string;
  desc: string;
}

export interface LegalSectionBlock {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: LegalDetailItem[];
}

export interface LegalDocConfig {
  metaTitle: string;
  metaDesc: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  overview: LegalOverviewItem[];
  sections: LegalSectionBlock[];
}

export interface FaqCategory {
  tag: string;
  title: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
}

export interface LegalTranslationsBundle {
  privacy: LegalDocConfig;
  accessibility: LegalDocConfig;
  faq: {
    metaTitle: string;
    metaDesc: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    categories: FaqCategory[];
  };
}

export const legalTranslations: Record<Locale, LegalTranslationsBundle> = {
  sv: {
    privacy: {
      metaTitle: 'Integritet & GDPR | DFT – Din Fotbollstränare',
      metaDesc:
        'Läs hur DFT – Din Fotbollstränare hanterar personuppgifter enligt GDPR, samtycke för minderåriga spelare och dina rättigheter.',
      hero: {
        eyebrow: 'INTEGRITET • GDPR • TRYGGHET',
        title: 'Dina uppgifter i trygga händer',
        subtitle:
          'Transparens även i hur vi hanterar data. Vi samlar aldrig in mer information än nödvändigt för att återkoppla kring träning, scouting eller utbildning.',
      },
      overview: [
        { label: 'PERSONUPPGIFTSANSVARIG', value: 'DFT – Din Fotbollstränare (Christer Andersson)' },
        { label: 'LAGLIG GRUND', value: 'Avtal, samtycke & berättigat intresse' },
        { label: 'LAGRINGSTID', value: 'Upp till 24 månader eller enligt avtal' },
        { label: 'KONTAKT & DATASKYDD', value: 'christer@fotbollsanalys.se' },
      ],
      sections: [
        {
          eyebrow: 'VILKA UPPGIFTER VI HANTERAR',
          title: 'Aldrig mer än vad som krävs för att svara dig',
          subtitle: 'Uppgifter lämnas frivilligt vid förfrågan om träning, scoutinguppdrag eller föreningssamarbete.',
          items: [
            {
              tag: '01 • IDENTITET',
              title: 'Namn, roll & ort',
              desc: 'För att veta om förfrågan gäller spelare, förälder, tränare, klubb eller samarbetspartner samt anpassa upplägget efter region.',
            },
            {
              tag: '02 • KONTAKT',
              title: 'E-postadress & telefonnummer',
              desc: 'Används uteslutande för att besvara din förfrågan, skicka träningsförslag eller boka in tider.',
            },
            {
              tag: '03 • TRÄNING & MÅL',
              title: 'Spelarprofil, ålder & meddelande',
              desc: 'Frivillig information som hjälper tränarteamet att planera nivåanpassade pass, tester eller Player Cards.',
            },
            {
              tag: '04 • MINDERÅRIGA',
              title: 'Vårdnadshavares samtycke & bildpolicy',
              desc: 'För spelare under 18 år krävs alltid målsmans godkännande vid bokning samt separat skriftligt samtycke före publicering av bild- eller videomaterial.',
            },
          ],
        },
        {
          eyebrow: 'DINA RÄTTIGHETER ENLIGT GDPR',
          title: 'Du äger alltid kontrollen över din data',
          subtitle: 'Kontakta oss när som helst på christer@fotbollsanalys.se så hanterar vi ditt ärende skyndsamt.',
          items: [
            {
              tag: 'REGISTERUTDRAG',
              title: 'Begära utdrag',
              desc: 'Du har rätt att kostnadsfritt få veta vilka personuppgifter DFT behandlar om dig eller ditt barn.',
            },
            {
              tag: 'RÄTTELSE',
              title: 'Rätta felaktig information',
              desc: 'Felaktiga, inaktuella eller ofullständiga uppgifter rättas omedelbart efter begäran.',
            },
            {
              tag: 'RADERING',
              title: 'Bli raderad ("rätten att bli glömd")',
              desc: 'Uppgifter raderas skyndsamt när de inte längre behövs för ändamålet eller när samtycke återkallas.',
            },
            {
              tag: 'SÄKERHET',
              title: 'Kryptering & ingen försäljning',
              desc: 'All trafik sker över krypterad HTTPS. Vi säljer, hyr eller delar aldrig personuppgifter till externa annonsörer.',
            },
          ],
        },
      ],
    },

    accessibility: {
      metaTitle: 'Tillgänglighet & WCAG | DFT – Din Fotbollstränare',
      metaDesc:
        'DFT:s arbete med digital tillgänglighet enligt WCAG 2.1 AA för en snabb, tydlig och inkluderande webbplats på alla skärmar.',
      hero: {
        eyebrow: 'TILLGÄNGLIGHET • WCAG 2.1 AA',
        title: 'En plattform byggd för alla',
        subtitle:
          'Spelare, föräldrar, tränare och klubbar ska kunna använda webbplatsen lika enkelt oavsett enhet, hjälpmedel eller uppkoppling.',
      },
      overview: [
        { label: 'RESPONSIV DESIGN', value: '100 % mobilanpassad layout' },
        { label: 'KONTRAST & FÄRG', value: 'Tydlig kontrast på ljusa & mörka ytor' },
        { label: 'TANGENTBORD', value: 'Fullt navigerbar med fokusmarkering' },
        { label: 'STANDARD', value: 'Semantisk HTML5 & ARIA-stöd' },
      ],
      sections: [
        {
          eyebrow: 'TEKNISKA & VISUELLA PRINCIPER',
          title: 'Så säkerställer vi läsbarhet och kontroll',
          subtitle: 'Varje komponent utformas med tydlig typografisk hierarki, rena kontrastytor och förutsägbar navigation.',
          items: [
            {
              tag: '01 • SKALNING',
              title: 'Zoom upp till 200 %',
              desc: 'Textstorlek och layout skalar följsamt utan att knappar, formulär eller sektioner överlappar eller bryts.',
            },
            {
              tag: '02 • KONTRAST',
              title: 'Tydliga färgkontraster',
              desc: 'Balansen mellan DFT Black (#0B0B0D), vitt, ljusgrått och accentguld säkerställer hög läsbarhet i både solljus och mörkt läge.',
            },
            {
              tag: '03 • SKÄRMLÄSARE',
              title: 'Logisk rubrikstruktur & ARIA',
              desc: 'Sidorna använder semantiska HTML-element, tydliga alt-texter, `role="tablist"` och `aria-expanded` för interaktiva vyer.',
            },
            {
              tag: '04 • RÖRELSEKÄNSLIGHET',
              title: 'Anpassad rörelse & fokus',
              desc: 'Animationer hålls diskreta och respekterar webbläsarens preferens för minskad rörelse vid tangentbords- och skärmläsarnavigering.',
            },
          ],
        },
        {
          eyebrow: 'FEEDBACK & UPPDATERING',
          title: 'Hjälp oss att förbättra upplevelsen',
          subtitle: 'Vi testar plattformen löpande och välkomnar återkoppling om du stöter på hinder.',
          items: [
            {
              tag: 'RAPPORTERA HINDER',
              title: 'Kontakta oss direkt vid brister',
              desc: 'Upptäcker du något som är svårt att läsa eller navigera? Mejla christer@fotbollsanalys.se eller ring +46 73 313 71 30 så åtgärdar vi det skyndsamt.',
            },
            {
              tag: 'KONTINUERLIG KVALITET',
              title: 'Löpande tillgänglighetsgranskning',
              desc: 'Inför varje större uppdatering verifieras HTML-semantik, kontraster, mobila tryckytor och tangentbordsfokus.',
            },
          ],
        },
      ],
    },

    faq: {
      metaTitle: 'Vanliga frågor (FAQ) | DFT – Din Fotbollstränare',
      metaDesc:
        'Svar på vanliga frågor om individuell fotbollsträning, 5/10/20-pass, metodiken SEE–THINK–ACT–reTHINK–LEARN, scouting och föreningssamarbeten.',
      hero: {
        eyebrow: 'KUNSKAPSBAS • VANLIGA FRÅGOR',
        title: 'Vanliga frågor & svar',
        subtitle:
          'Tydliga svar om hur träningen fungerar, hur paket och scouting bokas samt vad som gör DFT:s pedagogik unik.',
      },
      categories: [
        {
          tag: '01 • SPELARE & FÖRÄLDRAR',
          title: 'Träning, ålder & paketupplägg',
          items: [
            {
              question: 'Vilken ålder och nivå passar individuell träning (PT) och Duo för?',
              answer:
                'DFT arbetar med både ambitiösa ungdomsspelare (flickor och pojkar) samt junior- och seniorspelare (dam och herr). Varje pass utgår alltid från spelarens nuvarande nivå, mognad och personliga målsättning.',
            },
            {
              question: 'Vad är skillnaden på 5, 10 och 20-passpaket samt DFT Next Level?',
              answer:
                '5-passpaketet ger en fokuserad start för teknik och scanning. 10-pass Performance inkluderar en Individuell Utvecklingsplan (IUP) och videoinslag, medan 20-pass Next Level / Academy PRO är ett komplett säsongsprogram med testdata, matchanalys och mentorskap.',
            },
            {
              question: 'Hur tryggt är det för yngre spelare?',
              answer:
                'Trygghet är kärnan i DFT. Med 26 års erfarenhet som rektor inom samtliga skolformer vet Christer Andersson hur unga människor lär sig bäst – alltid med utgångspunkt i mottot "First as a human being, then as a player".',
            },
          ],
        },
        {
          tag: '02 • METODIK & DATA',
          title: 'SEE → THINK → ACT → reTHINK → LEARN & XRUN',
          items: [
            {
              question: 'Hur skiljer sig DFT från vanliga fotbollsövningar med koner?',
              answer:
                'Vi mäter aldrig utveckling i hur snyggt en övning ser ut – utan i förändrat matchbeteende. Därför tränas perception och scanning (SEE) och spelförståelse (THINK) alltid tillsammans med det tekniska utförandet (ACT) och efterföljande reflektion (reTHINK → LEARN).',
            },
            {
              question: 'Hur används XRUN och fotbollsanalys.se i träningen?',
              answer:
                'Genom XRUN kartläggs snabbhet, explosivitet och fysiska nyckeltal objektivt över tid. Via fotbollsanalys.se kopplar vi detta till verkliga matchklipp så att spelaren ser exakt hur beslut och rörelsemönster flyttas från träning till match.',
            },
          ],
        },
        {
          tag: '03 • SCOUTING & TEAM',
          title: 'Internationell scouting & Player Pathway',
          items: [
            {
              question: 'Vad erbjuder DFT:s scoutingteam?',
              answer:
                'Teamet (Christer Andersson, Jessica Julin och Jörgen Eriksson) arbetar med IPSO-certifierad scouting, oberoende spelarbedömningar, professionella Player Cards, klubbuppdrag samt Player Pathway och mentorskap i Sverige, Europa och Afrika.',
            },
            {
              question: 'Kan ni komma till vår förening eller arrangera uppdrag utanför Göteborg?',
              answer:
                'Ja! Basen är Göteborg / Västra Götaland, men DFT genomför regelbundet tränarutbildningar, målvaktssatsningar, camper och scoutinguppdrag i hela Sverige (bl.a. Luleå, Umeå, Helsingborg och Malmö) samt internationellt.',
            },
          ],
        },
        {
          tag: '04 • BOKNING & KONTAKT',
          title: 'Hur går det till att komma igång?',
          items: [
            {
              question: 'Hur bokar jag ett första pass eller ställer en förfrågan?',
              answer:
                'Gå till Kontakta oss (/contact), välj om du är Spelare, Förälder, Tränare, Klubb eller Partner och fyll i dina önskemål. Du kan även höra av dig direkt via WhatsApp, telefon (+46 73 313 71 30) eller mejl till christer@fotbollsanalys.se.',
            },
            {
              question: 'Kan föreningar anlita DFT för tränarutbildning eller målvaktsträning?',
              answer:
                'Absolut. DFT stöttar föreningar med skräddarsydd tränar- och ledarutbildning, gruppdynamik (PEOPLE Personal Passion Performance), positionsspecifika kliniker och specialistuppdrag som målvaktsträning.',
            },
          ],
        },
      ],
    },
  },

  en: {
    privacy: {
      metaTitle: 'Privacy & GDPR | DFT – Din Fotbollstränare',
      metaDesc:
        'Learn how DFT – Din Fotbollstränare processes personal data under GDPR, protects underage players and respects your rights.',
      hero: {
        eyebrow: 'PRIVACY • GDPR • SAFEGUARDING',
        title: 'Your data in safe hands',
        subtitle:
          'We practice full transparency regarding data. We only collect what is strictly necessary to respond to coaching, scouting or club inquiries.',
      },
      overview: [
        { label: 'DATA CONTROLLER', value: 'DFT – Din Fotbollstränare (Christer Andersson)' },
        { label: 'LEGAL BASIS', value: 'Contract, consent & legitimate interest' },
        { label: 'RETENTION', value: 'Up to 24 months or per agreement' },
        { label: 'CONTACT & PRIVACY', value: 'christer@fotbollsanalys.se' },
      ],
      sections: [
        {
          eyebrow: 'DATA WE PROCESS',
          title: 'Never more than needed to respond properly',
          subtitle: 'Information is provided voluntarily when inquiring about player coaching, scouting assignments or club partnerships.',
          items: [
            {
              tag: '01 • IDENTITY',
              title: 'Name, role & location',
              desc: 'Helps us understand whether you reach out as a player, parent, coach, club or partner and match sessions by region.',
            },
            {
              tag: '02 • CONTACT',
              title: 'Email address & phone number',
              desc: 'Used strictly to answer your inquiry, share training proposals or schedule sessions.',
            },
            {
              tag: '03 • PROFILE',
              title: 'Player context, age & message',
              desc: 'Voluntary context allowing our coaching team to prepare tailored sessions, assessments or Player Cards.',
            },
            {
              tag: '04 • MINORS',
              title: 'Parental consent & photo safeguards',
              desc: 'Players under 18 always require guardian approval for bookings and explicit written consent prior to publishing photos or match footage.',
            },
          ],
        },
        {
          eyebrow: 'YOUR GDPR RIGHTS',
          title: 'Full ownership over your information',
          subtitle: 'Contact christer@fotbollsanalys.se at any time and we will handle your request promptly.',
          items: [
            {
              tag: 'ACCESS',
              title: 'Request data extract',
              desc: 'You have the right to receive confirmation and a free overview of any personal data DFT holds about you or your child.',
            },
            {
              tag: 'RECTIFICATION',
              title: 'Correct inaccurate data',
              desc: 'Any outdated or incorrect details will be updated without delay upon notice.',
            },
            {
              tag: 'ERASURE',
              title: 'Request deletion',
              desc: 'Personal details are removed promptly once no longer needed or when consent is withdrawn.',
            },
            {
              tag: 'SECURITY',
              title: 'Encrypted & never sold',
              desc: 'All traffic runs over encrypted HTTPS. We never sell, rent or trade personal information with third parties.',
            },
          ],
        },
      ],
    },

    accessibility: {
      metaTitle: 'Accessibility & WCAG | DFT – Din Fotbollstränare',
      metaDesc:
        'DFT commitment to digital accessibility under WCAG 2.1 AA for clear typography, contrast and keyboard navigation across devices.',
      hero: {
        eyebrow: 'ACCESSIBILITY • WCAG 2.1 AA',
        title: 'A platform built for everyone',
        subtitle:
          'Players, parents, coaches and club directors deserve an effortless experience regardless of device, screen size or assistive technology.',
      },
      overview: [
        { label: 'RESPONSIVENESS', value: '100% mobile-adapted layout' },
        { label: 'READABILITY', value: 'Verified light & dark contrast ratios' },
        { label: 'KEYBOARD', value: 'Full focus & keyboard navigation' },
        { label: 'STANDARDS', value: 'Semantic HTML5 & ARIA attributes' },
      ],
      sections: [
        {
          eyebrow: 'TECHNICAL & VISUAL STANDARDS',
          title: 'How we ensure legibility and control',
          subtitle: 'Built cleanly with structured semantic headings, calm whitespace and predictable interactive controls.',
          items: [
            {
              tag: '01 • ZOOM',
              title: 'Scalable up to 200%',
              desc: 'Text and grids scale cleanly in modern browsers without overlapping buttons, forms or overlapping text.',
            },
            {
              tag: '02 • CONTRAST',
              title: 'High-clarity color pairing',
              desc: 'Careful balance across DFT Black (#0B0B0D), crisp white, light paper (#F4F5F7) and gold accents supports low-vision legibility.',
            },
            {
              tag: '03 • SCREEN READERS',
              title: 'Semantic landmarks & ARIA',
              desc: 'Uses clean heading hierarchy, descriptive alt labels, `role="tablist"` and `aria-expanded` on interactive sections.',
            },
            {
              tag: '04 • MOTION',
              title: 'Reduced-motion respect',
              desc: 'Subtle hover and transition motion honors user accessibility settings cleanly without flashing content.',
            },
          ],
        },
        {
          eyebrow: 'FEEDBACK & SUPPORT',
          title: 'Help us improve accessibility',
          subtitle: 'We review site usability continuously and respond quickly if you encounter any barrier.',
          items: [
            {
              tag: 'REPORT AN ISSUE',
              title: 'Reach out directly',
              desc: 'If any page or document is difficult to access, contact christer@fotbollsanalys.se or call +46 73 313 71 30 and we will assist immediately.',
            },
            {
              tag: 'ONGOING AUDIT',
              title: 'Continuous quality checks',
              desc: 'Every update is verified for contrast compliance, touch targets, keyboard tab order and fast loading across devices.',
            },
          ],
        },
      ],
    },

    faq: {
      metaTitle: 'Frequently Asked Questions (FAQ) | DFT – Din Fotbollstränare',
      metaDesc:
        'Answers to common questions about 1-on-1 coaching, training packages, SEE–THINK–ACT–reTHINK–LEARN methodology, scouting and club workshops.',
      hero: {
        eyebrow: 'KNOWLEDGE BASE • FAQ',
        title: 'Frequently asked questions',
        subtitle:
          'Direct answers on training formats, packages, scouting and what makes DFT’s pedagogical model different.',
      },
      categories: [
        {
          tag: '01 • PLAYERS & PARENTS',
          title: 'Training formats, ages & packages',
          items: [
            {
              question: 'What ages and playing levels are suited for 1-on-1 and Duo coaching?',
              answer:
                'DFT coaches ambitious youth players (girls and boys) as well as junior and senior athletes (women and men). Every program adapts directly to current ability, maturity and personal goals.',
            },
            {
              question: 'What is the difference between 5, 10 and 20-session blocks and DFT Next Level?',
              answer:
                'The 5-session block sets a sharp foundation in scanning and ball mastery. 10-Session Performance adds an Individual Development Plan (IUP) and video checkpoints, while 20-Session Next Level / Academy PRO covers full-season progression with testing, match analysis and mentorship.',
            },
            {
              question: 'How safe and supportive is the coaching environment for younger players?',
              answer:
                'Psychological safety sits at the heart of DFT. Backed by 26 years as a school principal across every educational stage, Christer Andersson always puts the human before the player ("First as a human being, then as a player").',
            },
          ],
        },
        {
          tag: '02 • METHODOLOGY & DATA',
          title: 'SEE → THINK → ACT → reTHINK → LEARN & XRUN',
          items: [
            {
              question: 'How does DFT differ from traditional cone drills?',
              answer:
                'Progress is never measured in isolated drills – only in changed match behaviour. That is why perception/scanning (SEE) and game awareness (THINK) are trained seamlessly alongside execution (ACT) and reflection (reTHINK → LEARN).',
            },
            {
              question: 'How do XRUN metrics and match video analysis integrate into sessions?',
              answer:
                'Through XRUN, speed, explosiveness and conditioning metrics are benchmarked objectively, paired with match footage via fotbollsanalys.se so players clearly transfer training habits onto the weekend pitch.',
            },
          ],
        },
        {
          tag: '03 • SCOUTING & TEAM',
          title: 'International scouting & Player Pathway',
          items: [
            {
              question: 'What does DFT International Scouting provide?',
              answer:
                'Led by Christer Andersson together with Jessica Julin and Jörgen Eriksson, DFT delivers IPSO-certified scouting, objective evaluations, professional Player Cards, club assignments and Player Pathway advisory across Sweden, Europe and Africa.',
            },
            {
              question: 'Do you work outside Gothenburg and across Sweden or abroad?',
              answer:
                'Yes. While anchored in Gothenburg / Västra Götaland, DFT regularly conducts training blocks, club education, goalkeeper clinics and scouting missions across Sweden (incl. Luleå, Umeå, Helsingborg, Malmö) and internationally.',
            },
          ],
        },
        {
          tag: '04 • BOOKING & CLUBS',
          title: 'Getting started with DFT',
          items: [
            {
              question: 'How do I book an initial session or send an inquiry?',
              answer:
                'Visit Contact (/contact), pick your role (Player, Parent, Coach, Club or Partner) and submit your request. You can also reach out directly via WhatsApp, phone (+46 73 313 71 30) or email christer@fotbollsanalys.se.',
            },
            {
              question: 'Can clubs book coach education or specialist goalkeeper coaching?',
              answer:
                'Yes. DFT supports clubs and academies with coach & leadership workshops, team dynamics (PEOPLE Personal Passion Performance), specialist clinics and dedicated goalkeeper programs.',
            },
          ],
        },
      ],
    },
  },
};
