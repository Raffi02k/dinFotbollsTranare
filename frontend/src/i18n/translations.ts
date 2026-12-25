export type Locale = 'sv' | 'en';

export interface MethodologyStep {
  code: string;
  title: string;
  desc: string;
}

export interface TranslationContent {
  meta: {
    homeTitle: string;
    homeDesc: string;
  };
  nav: {
    development: string;
    scouting: string;
    education: string;
    about: string;
    contact: string;
    cta: string;
    homeAria: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    proofLine: string;
    titleLines: [string, string, string];
    subtitle: string;
    ctaPrimary: string;
    glassCards: [
      {
        title: string;
        desc: string;
        linkLabel: string;
        path: string;
      },
      {
        title: string;
        desc: string;
        linkLabel: string;
        path: string;
      }
    ];
  };
  trust: {
    partnersLabel: string;
    stats: Array<{
      value: string;
      label: string;
    }>;
  };
  manifesto: {
    eyebrow: string;
    title: string;
    lead: string;
    caption: string;
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: Array<{
      id: string;
      tag: string;
      title: string;
      desc: string;
      cta: string;
      path: string;
    }>;
    roleBarLabel: string;
    roles: Array<{
      id: string;
      label: string;
    }>;
  };
  methodology: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: MethodologyStep[];
    foundationsLabel: string;
    foundations: string[];
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  conversion: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    directLabel: string;
    locationLabel: string;
  };
  footer: {
    description: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    partnersLabel: string;
    privacyLink: string;
    accessibilityLink: string;
    cookiesBtn: string;
    faqLink: string;
    copyright: string;
    builtBy: string;
  };
  placeholder: {
    badge: string;
    noteTitle: string;
    noteBody: string;
    backHome: string;
    goContact: string;
    pages: Record<
      'development' | 'scouting' | 'education' | 'about' | 'contact',
      {
        title: string;
        subtitle: string;
        highlights: string[];
      }
    >;
  };
  notFound: {
    badge: string;
    title: string;
    desc: string;
    homeBtn: string;
    backBtn: string;
  };
  cookies: {
    title: string;
    subtitle: string;
    necessaryTitle: string;
    necessaryDesc: string;
    analyticsTitle: string;
    analyticsDesc: string;
    marketingTitle: string;
    marketingDesc: string;
    acceptAll: string;
    save: string;
  };
}

export const translations: Record<Locale, TranslationContent> = {
  sv: {
    meta: {
      homeTitle: 'DFT – Din Fotbollstränare | Spelarutveckling, Scouting & Utbildning',
      homeDesc:
        'DFT (Din Fotbollstränare) kombinerar 26 års pedagogisk erfarenhet med elitutbildning, matchanalys och internationell scouting. Göteborg & internationellt.',
    },
    nav: {
      development: 'Development',
      scouting: 'Scouting',
      education: 'Education',
      about: 'Om DFT',
      contact: 'Kontakt',
      cta: 'Boka träning',
      homeAria: 'DFT Din Fotbollstränare Hem',
      openMenu: 'Öppna meny',
      closeMenu: 'Stäng meny',
    },
    hero: {
      proofLine: '26+ års pedagogisk erfarenhet • TikiTaka • IPSO Scout',
      titleLines: ['UTVECKLAR', 'MÄNNISKOR.', 'FORMAR SPELARE.'],
      subtitle:
        'Individuell elitutveckling, internationell scouting och modern tränarutbildning med bas i Göteborg.',
      ctaPrimary: 'Starta din utveckling',
      glassCards: [
        {
          title: 'Player Development',
          desc: 'Individuell träning, Duo & DFT Next Level.',
          linkLabel: 'Utforska',
          path: '/development',
        },
        {
          title: 'International Scouting',
          desc: 'Talangidentifiering & Player Pathway.',
          linkLabel: 'Utforska',
          path: '/scouting',
        },
      ],
    },
    trust: {
      partnersLabel: 'SAMARBETSPARTNERS',
      stats: [
        { value: '26+ ÅR', label: 'Pedagogik & ledarskap' },
        { value: 'TIKITAKA', label: 'Head Instructor' },
        { value: 'IPSO', label: 'Internationell Scout' },
        { value: 'SVFF & COERVER', label: 'Licensierad tränare' },
      ],
    },
    manifesto: {
      eyebrow: 'PEDAGOGIK • ELITFOTBOLL • GÖTEBORG',
      title: 'Vi utvecklar människan innan vi formar spelaren.',
      lead:
        'Med 26 års bakgrund som rektor och ledare förenar Christer Andersson pedagogisk trygghet med internationell elitmetodik inom TikiTaka och IPSO Scouting.',
      caption: 'Utbildning möter matchverklighet – från Göteborg till internationella akademier.',
    },
    pillars: {
      eyebrow: 'TRE PELARE • EN PLATTFORM',
      title: 'Välj din väg inom DFT',
      subtitle:
        'Från individuell träning till internationell scouting och föreningsutveckling.',
      cards: [
        {
          id: 'development',
          tag: '01 • PLAYER DEVELOPMENT & PERFORMANCE',
          title: 'Player Development',
          desc: 'Individuell fotbollsträning, Duo, Small Group, DFT Next Level, XRUN-tester och matchanalys.',
          cta: 'Utforska Development',
          path: '/development',
        },
        {
          id: 'scouting',
          tag: '02 • SCOUTING & PLAYER PATHWAY',
          title: 'International Scouting',
          desc: 'Professionella Player Cards, scoutinguppdrag, talangidentifiering och karriärvägledning.',
          cta: 'Utforska Scouting',
          path: '/scouting',
        },
        {
          id: 'education',
          tag: '03 • EDUCATION & CAMPS',
          title: 'Football Education',
          desc: 'Tränarutbildning, elitcamper, specialistclinics och utveckling av lag och akademier.',
          cta: 'Utforska Education',
          path: '/education',
        },
      ],
      roleBarLabel: 'Jag söker hjälp som:',
      roles: [
        { id: 'player', label: 'Spelare' },
        { id: 'parent', label: 'Förälder' },
        { id: 'coach', label: 'Tränare' },
        { id: 'club', label: 'Klubb / Akademi' },
        { id: 'partner', label: 'Partner' },
      ],
    },
    methodology: {
      eyebrow: 'DREAM • REPEAT • ACHIEVE',
      title: 'Metodiken bakom varje pass',
      subtitle:
        'Utveckling mäts i förändrat matchbeteende – inte bara i övningar.',
      steps: [
        {
          code: '01 • SEE',
          title: 'Perception & Scanning',
          desc: 'Samla information och orientera sig innan bollen kommer.',
        },
        {
          code: '02 • THINK',
          title: 'Spelintelligens',
          desc: 'Tolka situationer, förutse händelser och välja rätt lösning.',
        },
        {
          code: '03 • ACT',
          title: 'Beslutsfattande',
          desc: 'Tekniskt genomförande i rätt ögonblick och riktning.',
        },
        {
          code: '04 • reTHINK',
          title: 'Reflektion',
          desc: 'Se misstag som information – vad hände och vad justerar vi?',
        },
        {
          code: '05 • LEARN',
          title: 'Matchöverföring',
          desc: 'Långsiktigt lärande som syns i skarp matchmiljö.',
        },
      ],
      foundationsLabel: 'FYRA GRUNDSTENAR',
      foundations: ['Teknik', 'Taktik', 'Fysik', 'Mental träning'],
    },
    team: {
      eyebrow: 'TEAMET & PEDAGOGIKEN',
      title: 'Erfarenhet som gör skillnad',
      subtitle:
        '26 år som rektor kombinerat med elitfotboll och internationellt scoutingnätverk.',
      cta: 'Möt teamet & filosofin',
    },
    conversion: {
      eyebrow: 'BEYOND TRAINING. BEYOND PERFORMANCE.',
      title: 'Redo att ta nästa steg?',
      subtitle:
        'Boka individuell träning, diskutera ett scoutinguppdrag eller utveckla er förening.',
      ctaPrimary: 'Skicka förfrågan',
      ctaSecondary: 'Skriv på WhatsApp',
      directLabel: 'DIREKTKONTAKT',
      locationLabel: 'UTGÅNGSPUNKT & RÄCKVIDD',
    },
    footer: {
      description:
        'Modern plattform för spelarutveckling, internationell scouting, tränarutbildning och karriärvägledning.',
      navTitle: 'NAVIGERING',
      servicesTitle: 'VERKSAMHETSOMRÅDEN',
      contactTitle: 'KONTAKT',
      partnersLabel: 'OFFICIELLA PARTNERS:',
      privacyLink: 'Integritet & GDPR',
      accessibilityLink: 'Tillgänglighet',
      cookiesBtn: 'Cookie-inställningar',
      faqLink: 'FAQ',
      copyright: 'Din Fotbollstränare (DFT). Alla rättigheter förbehållna.',
      builtBy: 'Byggd av',
    },
    placeholder: {
      badge: 'ROUTING REDO • FAS 2 UNDERSIDA',
      noteTitle: 'Startsida & routing uppsatt – redo för godkännande',
      noteBody:
        'Denna undersida byggs ut komplett med fullständigt innehåll, struktur och interaktivitet så snart du har godkänt startsidan.',
      backHome: 'Tillbaka till startsidan',
      goContact: 'Gå till kontakt',
      pages: {
        development: {
          title: 'Player Development & Performance',
          subtitle:
            'Individuell träning, Duo, Small Group, DFT Next Level, Academy PRO, målvaktsträning, IUP, XRUN-tester och matchanalys.',
          highlights: [
            'Individuell fotbollsträning, Duo & Small Group',
            'DFT Next Level, DFT Academy PRO & IUP',
            'XRUN-data, snabbhet/explosivitet & videoanalys',
          ],
        },
        scouting: {
          title: 'International Scouting & Player Pathway',
          subtitle:
            'Nationell och internationell scouting, professionella Player Cards, scoutingrapporter, club trials och mentorskap.',
          highlights: [
            'IPSO-certifierad scouting & spelarutvärdering',
            'Professionella Player Cards & scoutinguppdrag',
            'Player Pathway, mentorskap & karriärplanering',
          ],
        },
        education: {
          title: 'Football Education & Camps',
          subtitle:
            'Tränar- och ledarutbildningar, workshops, föreningsutveckling samt camper och specialistclinics.',
          highlights: [
            'Tränarutbildning i DFT:s pedagogik & metodik',
            'Utveckling av föreningar, lag & akademier',
            'Fotbollscamper, elitcamper & specialistclinics',
          ],
        },
        about: {
          title: 'Teamet & Metodiken',
          subtitle:
            'Christer Andersson, Jessica Julin, Jörgen Eriksson och filosofin bakom SEE → THINK → ACT → reTHINK → LEARN.',
          highlights: [
            'Christer Andersson – 26 år som rektor & TikiTaka Head Instructor',
            'Scoutingteamet med Jessica Julin & Jörgen Eriksson',
            'Partners: TikiTaka, XRUN, Kappa, ONEGRIP & Hockeylife',
          ],
        },
        contact: {
          title: 'Målgruppsanpassad Kontakt & Bokning',
          subtitle:
            'Snabb ingång för Spelare, Förälder, Tränare, Klubb/Akademi och Samarbetspartners.',
          highlights: [
            'Välj roll: Spelare / Förälder / Tränare / Klubb / Partner',
            'Direktkoppling till christer@fotbollsanalys.se & WhatsApp',
            'Telefon: +46 73 313 71 30 / +46 708 23 67 10',
          ],
        },
      },
    },
    notFound: {
      badge: '404 • SIDAN HITTADES INTE',
      title: 'Sidan kunde inte hittas',
      desc: 'Länken du följde finns inte eller har flyttats. Gå tillbaka till startsidan för att fortsätta.',
      homeBtn: 'Till startsidan',
      backBtn: 'Gå tillbaka',
    },
    cookies: {
      title: 'Cookie-inställningar',
      subtitle: 'Välj vilka cookies du tillåter när du använder webbplatsen.',
      necessaryTitle: 'Nödvändiga',
      necessaryDesc: 'Krävs för grundläggande funktioner som språkval och säkerhet.',
      analyticsTitle: 'Analys',
      analyticsDesc: 'Hjälper oss förstå hur webbplatsen används och förbättra upplevelsen.',
      marketingTitle: 'Marknadsföring',
      marketingDesc: 'Används för att anpassa och mäta kampanjer.',
      acceptAll: 'Acceptera alla',
      save: 'Spara val',
    },
  },
  en: {
    meta: {
      homeTitle: 'DFT – Din Fotbollstränare | Player Development, Scouting & Education',
      homeDesc:
        'DFT (Din Fotbollstränare) combines 26 years of educational leadership with elite football coaching, match analysis and international scouting.',
    },
    nav: {
      development: 'Development',
      scouting: 'Scouting',
      education: 'Education',
      about: 'About DFT',
      contact: 'Contact',
      cta: 'Book Training',
      homeAria: 'DFT Din Fotbollstränare Home',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      proofLine: '26+ yrs educational leadership • TikiTaka • IPSO Scout',
      titleLines: ['DEVELOPING', 'PEOPLE.', 'SHAPING PLAYERS.'],
      subtitle:
        'Individual elite development, international scouting and modern football education based in Gothenburg.',
      ctaPrimary: 'Start Your Development',
      glassCards: [
        {
          title: 'Player Development',
          desc: '1-on-1 training, Duo & DFT Next Level.',
          linkLabel: 'Explore',
          path: '/development',
        },
        {
          title: 'International Scouting',
          desc: 'Talent identification & Player Pathway.',
          linkLabel: 'Explore',
          path: '/scouting',
        },
      ],
    },
    trust: {
      partnersLabel: 'OFFICIAL PARTNERS',
      stats: [
        { value: '26+ YRS', label: 'Pedagogy & leadership' },
        { value: 'TIKITAKA', label: 'Head Instructor' },
        { value: 'IPSO', label: 'International Scout' },
        { value: 'SVFF & COERVER', label: 'Licensed Coach' },
      ],
    },
    manifesto: {
      eyebrow: 'PEDAGOGY • ELITE FOOTBALL • GOTHENBURG',
      title: 'We develop the human before we shape the player.',
      lead:
        'Backed by 26 years as a school principal and leader, Christer Andersson merges pedagogical clarity with international methodology across TikiTaka and IPSO Scouting.',
      caption: 'Pedagogy meets match reality — from Gothenburg to international academies.',
    },
    pillars: {
      eyebrow: 'THREE PILLARS • ONE PLATFORM',
      title: 'Choose your pathway with DFT',
      subtitle:
        'From individualized pitch performance to international scouting and club education.',
      cards: [
        {
          id: 'development',
          tag: '01 • PLAYER DEVELOPMENT & PERFORMANCE',
          title: 'Player Development',
          desc: '1-on-1 sessions, Duo, Small Group, DFT Next Level, XRUN testing and match video analysis.',
          cta: 'Explore Development',
          path: '/development',
        },
        {
          id: 'scouting',
          tag: '02 • SCOUTING & PLAYER PATHWAY',
          title: 'International Scouting',
          desc: 'Professional Player Cards, club scouting assignments, talent ID and career pathway advisory.',
          cta: 'Explore Scouting',
          path: '/scouting',
        },
        {
          id: 'education',
          tag: '03 • EDUCATION & CAMPS',
          title: 'Football Education',
          desc: 'Coach education, elite camps, specialist clinics and development programs for clubs and academies.',
          cta: 'Explore Education',
          path: '/education',
        },
      ],
      roleBarLabel: 'I am reaching out as a:',
      roles: [
        { id: 'player', label: 'Player' },
        { id: 'parent', label: 'Parent' },
        { id: 'coach', label: 'Coach' },
        { id: 'club', label: 'Club / Academy' },
        { id: 'partner', label: 'Partner' },
      ],
    },
    methodology: {
      eyebrow: 'DREAM • REPEAT • ACHIEVE',
      title: 'The methodology behind every session',
      subtitle:
        'Progress is measured in changed match behaviour – never just drills.',
      steps: [
        {
          code: '01 • SEE',
          title: 'Perception & Scanning',
          desc: 'Gather visual cues and scan the pitch before the ball arrives.',
        },
        {
          code: '02 • THINK',
          title: 'Game Intelligence',
          desc: 'Read situations early, anticipate play and solve problems independently.',
        },
        {
          code: '03 • ACT',
          title: 'Decision Execution',
          desc: 'Execute technical quality in the right moment and direction.',
        },
        {
          code: '04 • reTHINK',
          title: 'Reflection',
          desc: 'Treat mistakes as feedback – what happened and how do we adapt?',
        },
        {
          code: '05 • LEARN',
          title: 'Match Transfer',
          desc: 'Long-term learning proven in real competitive match environments.',
        },
      ],
      foundationsLabel: 'FOUR FOUNDATIONS',
      foundations: ['Technical', 'Tactical', 'Physical', 'Mental Performance'],
    },
    team: {
      eyebrow: 'TEAM & PEDAGOGY',
      title: 'Experience that builds trust',
      subtitle:
        '26 years as a principal paired with elite coaching credentials and international scouting.',
      cta: 'Meet the team & philosophy',
    },
    conversion: {
      eyebrow: 'BEYOND TRAINING. BEYOND PERFORMANCE.',
      title: 'Ready for your next step?',
      subtitle:
        'Book individual coaching, request a scouting assignment or elevate your club environment.',
      ctaPrimary: 'Send Inquiry',
      ctaSecondary: 'Message on WhatsApp',
      directLabel: 'DIRECT CONTACT',
      locationLabel: 'BASE & COVERAGE',
    },
    footer: {
      description:
        'Modern platform for player development, international scouting, coach education and career pathways.',
      navTitle: 'NAVIGATION',
      servicesTitle: 'CORE AREAS',
      contactTitle: 'CONTACT',
      partnersLabel: 'OFFICIAL PARTNERS:',
      privacyLink: 'Privacy & GDPR',
      accessibilityLink: 'Accessibility',
      cookiesBtn: 'Cookie settings',
      faqLink: 'FAQ',
      copyright: 'Din Fotbollstränare (DFT). All rights reserved.',
      builtBy: 'Built by',
    },
    placeholder: {
      badge: 'ROUTING READY • PHASE 2 SUBPAGE',
      noteTitle: 'Homepage & routing ready – awaiting approval',
      noteBody:
        'This dedicated page will be built out with full content, interactive modules and tailored layout once you approve the homepage.',
      backHome: 'Back to Homepage',
      goContact: 'Go to Contact',
      pages: {
        development: {
          title: 'Player Development & Performance',
          subtitle:
            '1-on-1 training, Duo, Small Group, DFT Next Level, Academy PRO, goalkeeper training, IUP, XRUN testing and match analysis.',
          highlights: [
            'Individual coaching, Duo & Small Group training',
            'DFT Next Level, DFT Academy PRO & Development Plans',
            'XRUN performance data, speed/power & video analysis',
          ],
        },
        scouting: {
          title: 'International Scouting & Player Pathway',
          subtitle:
            'National and international scouting, professional Player Cards, scouting reports, club trials and career mentorship.',
          highlights: [
            'IPSO certified scouting & player assessments',
            'Professional Player Cards & club assignments',
            'Player Pathway, mentorship & career planning',
          ],
        },
        education: {
          title: 'Football Education & Camps',
          subtitle:
            'Coach and leadership education, workshops, club and academy development plus specialist camps and clinics.',
          highlights: [
            'Coach education in DFT pedagogy & methodology',
            'Club, team & academy culture development',
            'Football camps, elite camps & specialist clinics',
          ],
        },
        about: {
          title: 'The Team & Methodology',
          subtitle:
            'Christer Andersson, Jessica Julin, Jörgen Eriksson and the philosophy behind SEE → THINK → ACT → reTHINK → LEARN.',
          highlights: [
            'Christer Andersson – 26 yrs principal & TikiTaka Head Instructor',
            'Scouting & development team incl. Jessica Julin & Jörgen Eriksson',
            'Partners: TikiTaka, XRUN, Kappa, ONEGRIP & Hockeylife',
          ],
        },
        contact: {
          title: 'Audience-Tailored Contact & Booking',
          subtitle:
            'Fast inquiry flow for Players, Parents, Coaches, Clubs/Academies and Partners.',
          highlights: [
            'Select role: Player / Parent / Coach / Club / Partner',
            'Direct connection to christer@fotbollsanalys.se & WhatsApp',
            'Phone: +46 73 313 71 30 / +46 708 23 67 10',
          ],
        },
      },
    },
    notFound: {
      badge: '404 • PAGE NOT FOUND',
      title: 'Page could not be found',
      desc: 'The link you followed does not exist or has moved. Return to the homepage to continue.',
      homeBtn: 'Go to Homepage',
      backBtn: 'Go back',
    },
    cookies: {
      title: 'Cookie Settings',
      subtitle: 'Choose which cookies you allow when browsing this site.',
      necessaryTitle: 'Necessary',
      necessaryDesc: 'Required for core functionality such as language preference and security.',
      analyticsTitle: 'Analytics',
      analyticsDesc: 'Helps us understand how visitors interact with the website.',
      marketingTitle: 'Marketing',
      marketingDesc: 'Used to measure and tailor campaigns.',
      acceptAll: 'Accept all',
      save: 'Save preferences',
    },
  },
};
