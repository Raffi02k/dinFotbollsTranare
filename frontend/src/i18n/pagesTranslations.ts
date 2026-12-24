import { Locale } from './translations';

export interface ServiceCardItem {
  tag?: string;
  title: string;
  desc: string;
  meta?: string;
}

export interface PathwayStep {
  step: string;
  title: string;
  desc: string;
}

export interface PagesTranslation {
  development: {
    metaTitle: string;
    metaDesc: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      ctaPath: string;
    };
    trainingSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: ServiceCardItem[];
    };
    performanceSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: ServiceCardItem[];
    };
    packagesSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      packages: Array<{
        id: string;
        badge: string;
        name: string;
        summary: string;
        points: string[];
        cta: string;
      }>;
    };
  };
  scouting: {
    metaTitle: string;
    metaDesc: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      ctaPath: string;
    };
    scoutingSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      regionsNote: string;
      items: ServiceCardItem[];
    };
    pathwaySection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      steps: PathwayStep[];
    };
    teamSpotlight: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
    };
  };
  education: {
    metaTitle: string;
    metaDesc: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      ctaPath: string;
    };
    clubSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      pedagogyHighlightTitle: string;
      pedagogyHighlightDesc: string;
      items: ServiceCardItem[];
    };
    campsSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      items: ServiceCardItem[];
    };
  };
  about: {
    metaTitle: string;
    metaDesc: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      ctaPath: string;
    };
    founderSection: {
      eyebrow: string;
      title: string;
      lead: string;
      body: string;
      highlights: Array<{
        value: string;
        label: string;
      }>;
      credentialsTitle: string;
      credentials: Array<{
        tag: string;
        title: string;
        detail: string;
      }>;
    };
    teamSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    valuesSection: {
      eyebrow: string;
      title: string;
      values: Array<{
        word: string;
        desc: string;
      }>;
    };
    partnersMediaSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      extraCollaborationsLabel: string;
      extraCollaborations: string[];
      mediaEyebrow: string;
      mediaTitle: string;
      mediaDesc: string;
    };
  };
  contact: {
    metaTitle: string;
    metaDesc: string;
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    roleLabel: string;
    roles: Array<{
      id: 'player' | 'parent' | 'coach' | 'club' | 'partner';
      label: string;
      hint: string;
      interests: string[];
    }>;
    form: {
      interestLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      orgOrAgeLabelPlayer: string;
      orgOrAgePlaceholderPlayer: string;
      orgOrAgeLabelOrg: string;
      orgOrAgePlaceholderOrg: string;
      cityLabel: string;
      cityPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      requiredError: string;
      successTitle: string;
      successBody: string;
      openEmailBtn: string;
      openWhatsappBtn: string;
      resetBtn: string;
    };
    direct: {
      title: string;
      subtitle: string;
      emailLabel: string;
      phoneLabel: string;
      whatsappLabel: string;
      whatsappAction: string;
      coverageLabel: string;
    };
  };
}

export const pagesTranslations: Record<Locale, PagesTranslation> = {
  sv: {
    development: {
      metaTitle: 'Player Development & Performance | DFT – Din Fotbollstränare',
      metaDesc:
        'Individuell fotbollsträning, Duo, Small Group, DFT Next Level, Academy PRO, IUP, XRUN-tester och matchanalys.',
      hero: {
        eyebrow: 'PLAYER DEVELOPMENT & PERFORMANCE',
        title: 'NÄSTA NIVÅ FÖR SPELAREN',
        subtitle:
          'Individuell träning, prestationsanalys och pedagogiskt ledarskap som omsätter teknik till skarpa matchbeslut.',
        ctaLabel: 'Boka träningspass',
        ctaPath: '/contact?role=player',
      },
      trainingSection: {
        eyebrow: 'DFT PLAYER DEVELOPMENT',
        title: 'Träningsformer byggda för matchöverföring',
        subtitle:
          'Varje upplägg utgår från spelarens ålder, position och ambition – med tydlig koppling till SEE → THINK → ACT → reTHINK → LEARN.',
        items: [
          {
            tag: '1-ON-1',
            title: 'Individuell fotbollsträning',
            desc: 'Personliga pass med fokus på perception, första touch, riktningsförändringar och beslutsfattande under press.',
          },
          {
            tag: '2–6 SPELARE',
            title: 'Duo & Small Group Training',
            desc: 'Matchlika spelsituationer i mindre grupp där samarbete, tajming och tempo utmanas kontinuerligt.',
          },
          {
            tag: 'ELITSPÅR',
            title: 'DFT Next Level & Academy PRO',
            desc: 'Fördjupade utvecklingsprogram för spelare med höga ambitioner som vill höja sin lägsta och högsta nivå.',
          },
          {
            tag: 'ROLLSPECIFIKT',
            title: 'Målvaktsträning & Positionsspel',
            desc: 'Positionsspecifik elitträning för utespelare och målvakter – bl.a. genom uppdrag med föreningar som Näsets SK.',
          },
          {
            tag: 'STRUKTUR',
            title: 'Individuella utvecklingsplaner (IUP)',
            desc: 'Långsiktiga mål, kontinuerlig uppföljning och konkreta delmål mellan träning och match.',
          },
          {
            tag: 'DIGITALT',
            title: 'DFT Online',
            desc: 'Kompletterande digital vägledning, analys och individuella övningsbanker mellan passen på plan.',
          },
        ],
      },
      performanceSection: {
        eyebrow: 'DFT PERFORMANCE',
        title: 'Mätbar fysik, data och matchanalys',
        subtitle:
          'Kombinerar elitutbildning inom fotbollsfys med datadriven kartläggning via XRUN och videoanalys via fotbollsanalys.se.',
        items: [
          {
            tag: 'XRUN & TESTER',
            title: 'Fysiska & fotbollsspecifika tester',
            desc: 'Datadriven prestationsanalys och kartläggning i samarbete med XRUN som ger tydliga nulägesvärden.',
          },
          {
            tag: 'HERMELINEN ELIT FYS',
            title: 'Snabbhet, explosivitet & styrka',
            desc: 'Fotbollsspecifik styrketräning, acceleration och reaktionsträning anpassad för spelarens växande kropp.',
          },
          {
            tag: 'FOTBOLLSANALYS.SE',
            title: 'Match- & videoanalys',
            desc: 'Genomgång av verkliga matchsituationer: scanning innan bollmottagning, löplinjer och val i avgörande ytor.',
          },
          {
            tag: '26 ÅRS REKTORSEXPERTIS',
            title: 'Mental prestationsutveckling',
            desc: 'Trygghet, självförtroende och reflektion där misstag blir information – först som människa, sedan som spelare.',
          },
        ],
      },
      packagesSection: {
        eyebrow: 'UPPLÄGG & PAKET',
        title: 'Välj den takt som passar din säsong',
        subtitle:
          'Börja med ett enskilt utvecklingspass eller arbeta systematiskt i block om 5, 10 eller 20 pass.',
        packages: [
          {
            id: '5-pass',
            badge: 'STARTPAKET',
            name: '5-Pass Utvecklingsblock',
            summary: 'Perfekt för att identifiera nyckelbeteenden och lägga grunden i SEE–THINK–ACT.',
            points: [
              '5 individuella eller Duo-pass på plan',
              'Tydlig teknisk & taktisk fokuspunkt',
              'Personlig återkoppling till spelare & förälder',
            ],
            cta: 'Förfrågan 5 pass',
          },
          {
            id: '10-pass',
            badge: 'MEST POPULÄR',
            name: '10-Pass Performance',
            summary: 'Kontinuerlig utveckling med mätbar förändring i matchbeteende och bolltempo.',
            points: [
              '10 skräddarsydda pass + uppföljning',
              'Individuell utvecklingsplan (IUP)',
              'Positionsspecifik anpassning & videoinslag',
            ],
            cta: 'Förfrågan 10 pass',
          },
          {
            id: '20-pass',
            badge: 'ELITPROGRAM',
            name: '20-Pass Next Level / Academy PRO',
            summary: 'Helhetsprogram över säsong för spelare som siktar mot akademi-, distrikts- eller elitnivå.',
            points: [
              '20 pass med progression i teknik, fysik & mental styrka',
              'Kompletterad med testdata & matchanalys',
              'Löpande mentorskap & karriärvägledning',
            ],
            cta: 'Ansök till Next Level',
          },
        ],
      },
    },

    scouting: {
      metaTitle: 'International Scouting & Player Pathway | DFT – Din Fotbollstränare',
      metaDesc:
        'IPSO-certifierad internationell scouting, Player Cards, scoutingrapporter, club trials och Player Pathway med Christer Andersson, Jessica Julin och Jörgen Eriksson.',
      hero: {
        eyebrow: 'INTERNATIONAL SCOUTING & PLAYER PATHWAY',
        title: 'TALANG, ANALYS & RÄTT VÄG VIDARE',
        subtitle:
          'IPSO-certifierad scoutingverksamhet och professionell vägledning som skapar trovärdiga broar mellan spelare, klubbar och internationella akademier.',
        ctaLabel: 'Begär scoutingtjänst',
        ctaPath: '/contact?role=club',
      },
      scoutingSection: {
        eyebrow: 'DFT INTERNATIONAL SCOUTING',
        title: 'Oberoende blick från plan till rapport',
        subtitle:
          'Med uppdrag i Sverige, Europa och Afrika (bl.a. Nigeria – Lagos & Abuja – samt Kamerun) levererar DFT strukturerad talangidentifiering.',
        regionsNote: 'Aktiva uppdrag: Sverige • Europa • Afrika (Nigeria & Kamerun)',
        items: [
          {
            tag: 'IPSO-CERTIFIERAD',
            title: 'Nationell & internationell scouting',
            desc: 'Live-scouting och turneringsbevakning med fokus på spelförståelse, beslutsfattande, karaktär och utvecklingspotential.',
          },
          {
            tag: 'DOKUMENTATION',
            title: 'Professionella Player Cards & Rapporter',
            desc: 'Konkreta spelarprofiler och djupgående scoutingrapporter utformade för sportchefer, agenter och akademier.',
          },
          {
            tag: 'KLUBBUPPDRAG',
            title: 'Scoutinguppdrag & Talangidentifiering',
            desc: 'Skräddarsydda uppdrag för föreningar som söker specifika spelarprofiler eller vill kvalitetssäkra sin rekrytering.',
          },
          {
            tag: 'NÄTVERK',
            title: 'Internationella scoutingevent & samarbeten',
            desc: 'Strukturerade akademi- och klubbsamarbeten samt internationella event där spelare får visa upp sig i rätt miljö.',
          },
        ],
      },
      pathwaySection: {
        eyebrow: 'DFT PLAYER PATHWAY',
        title: 'Långsiktig karriärvägledning i fyra steg',
        subtitle:
          'Vi stödjer spelare, tränare och sportchefer med ärlig vägledning, mentorskap och internationella möjligheter.',
        steps: [
          {
            step: '01 • ANALYS',
            title: 'Spelaranalys & Nuläge',
            desc: 'Vi utvärderar spelarens styrkor, matchbeteende och utvecklingsbehov via live-observation, video och data.',
          },
          {
            step: '02 • PLANERING',
            title: 'Karriärplanering & Mentorskap',
            desc: 'Realistisk och trygg vägledning kring träningsmiljö, nästa steg och personlig mognad – för spelare och föräldrar.',
          },
          {
            step: '03 • PROFILERING',
            title: 'Player Cards & Matchning',
            desc: 'Professionellt underlag som lyfter fram rätt egenskaper för mottagande tränare och sportchefer.',
          },
          {
            step: '04 • NÄSTA MILJÖ',
            title: 'Club Trials & Player Placement',
            desc: 'Internationella utvecklingsmöjligheter, provspel och uppföljning tillsammans med vårt nätverk av klubbar och partners.',
          },
        ],
      },
      teamSpotlight: {
        eyebrow: 'SCOUTINGTEAMET',
        title: 'Kombinerad erfarenhet från elitplan och scoutingläktare',
        subtitle:
          'DFT:s scoutingverksamhet leds av Christer Andersson tillsammans med Jessica Julin och Jörgen Eriksson.',
        ctaLabel: 'Läs mer om teamet',
      },
    },

    education: {
      metaTitle: 'Football Education & Camps | DFT – Din Fotbollstränare',
      metaDesc:
        'Tränarutbildningar, workshops, föreläsningar, föreningsutveckling, camper och specialistclinics med DFT.',
      hero: {
        eyebrow: 'FOOTBALL EDUCATION & CAMPS',
        title: 'KUNSKAP SOM LYFTER HELA FÖRENINGEN',
        subtitle:
          'Pedagogisk tränarutbildning, gruppdynamik och specialistcamper som avlastar ideella ledare och skapar hållbara utvecklingsmiljöer.',
        ctaLabel: 'Kontakta oss för uppdrag',
        ctaPath: '/contact?role=coach',
      },
      clubSection: {
        eyebrow: 'DFT EDUCATION',
        title: 'För tränare, föreningar och akademier',
        subtitle:
          'Certifierad fotbollskompetens (SvFF, Coerver, TikiTaka) förenad med 26 års ledarskap som rektor och arbete med gruppdynamik.',
        pedagogyHighlightTitle: 'Pedagogik som konkurrensfördel',
        pedagogyHighlightDesc:
          'Många tränare kan övningar – få förstår lika djupt hur barn, unga och vuxna faktiskt lär, motiveras och fungerar i grupp. Under PEOPLE Personal Passion Performance översätter vi skolans och ledarskapets bästa metoder direkt till fotbollsplanen.',
        items: [
          {
            tag: 'UTBILDNING',
            title: 'Tränar- & Ledarutbildningar',
            desc: 'Praktiska och teoretiska utbildningspass där föreningens ledare får konkreta verktyg i planering, feedback och spelförståelse.',
          },
          {
            tag: 'METODIK',
            title: 'DFT:s Pedagogik & SEE–THINK–ACT',
            desc: 'Implementera en gemensam röd tråd och spelarutvecklingsfilosofi över lag och ålderskullar.',
          },
          {
            tag: 'INSPIRATION',
            title: 'Workshops & Föreläsningar',
            desc: 'Föreläsningar för spelare, föräldrar och ledarstaber kring ledarskap, prestationsmiljöer, kommunikation och kravbild.',
          },
          {
            tag: 'B2B / KLUBB',
            title: 'Utveckling av Lag & Akademier',
            desc: 'Skräddarsydda föreningsuppdrag på plats – från enskilda träningsbesök till återkommande spelar- och ledarstöd.',
          },
        ],
      },
      campsSection: {
        eyebrow: 'DFT CAMPS & CLINICS',
        title: 'Intensiv utveckling på plan',
        subtitle:
          'Högkvalitativa camper och clinics där varje spelare blir sedd, utmanad och inspirerad.',
        items: [
          {
            tag: 'CAMP',
            title: 'Fotbollscamper',
            desc: 'Skollovs- och helgcamper med hög kvalitet i instruktion, små grupper och tydliga inlärningsmål.',
          },
          {
            tag: 'CLINIC',
            title: 'Specialist Clinics',
            desc: 'Fokuserade träningspass kring exempelvis första touch, scanning, avslut under press eller målvaktsaktioner.',
          },
          {
            tag: 'ELIT',
            title: 'Elit- & Positionsspecifika Camper',
            desc: 'För spelare som vill pröva sig i högre tempo med matchanalys, taktiska genomgångar och individuell feedback.',
          },
          {
            tag: 'EVENT',
            title: 'Internationella Event',
            desc: 'Camper och samarbetsträffar tillsammans med TikiTaka Football Development och internationella gästinstruktörer.',
          },
        ],
      },
    },

    about: {
      metaTitle: 'Om DFT – Teamet, Metodiken & Partners | Din Fotbollstränare',
      metaDesc:
        'Lär känna Christer Andersson, Jessica Julin och Jörgen Eriksson samt metodiken SEE → THINK → ACT → reTHINK → LEARN och DFT:s samarbetspartners.',
      hero: {
        eyebrow: 'OM DFT • VISION & TEAM',
        title: 'MÄNNISKAN FÖRST. SPELAREN SEN.',
        subtitle:
          'Vi utvecklar inte bara fotbollsspelare – vi utvecklar människor, prestationer och framtida möjligheter.',
        ctaLabel: 'Kontakta teamet',
        ctaPath: '/contact',
      },
      founderSection: {
        eyebrow: 'GRUNDARE & HEAD PERFORMANCE COACH',
        title: 'Christer Andersson',
        lead: '26 år som rektor inom samtliga skolformer möter internationell elitfotboll.',
        body: 'Med bakgrund från förskola till YH samt ledarskap och HR under varumärket PEOPLE Personal Passion Performance utgår varje pass från hur människan lär sig, tar emot feedback och växer i en prestationsmiljö.',
        highlights: [
          { value: '26+ ÅR', label: 'Rektor & pedagogiskt ledarskap' },
          { value: 'TIKITAKA', label: 'Head Instructor (höst 2025)' },
          { value: 'IPSO', label: 'Internationell scout i Afrika & Europa' },
        ],
        credentialsTitle: 'FORMELL KOMPETENS & UPPDRAG',
        credentials: [
          {
            tag: '01 • PEDAGOGIK',
            title: 'Rektor & Ledare (PEOPLE)',
            detail: '26 års erfarenhet från förskola, grundskola, gymnasium, VUX, YH samt HR och gruppdynamik.',
          },
          {
            tag: '02 • TIKITAKA',
            title: 'Head Instructor',
            detail: 'Utnämnd hösten 2025 (efterträdde Tommy Johansson) på TikiTaka Football Development.',
          },
          {
            tag: '03 • SCOUTING',
            title: 'IPSO Internationell Scout',
            detail: 'Certifierad internationell scout med skarpa uppdrag i bl.a. Nigeria (Lagos & Abuja) och Kamerun.',
          },
          {
            tag: '04 • LICENSER & FYS',
            title: 'SvFF, Coerver & Elitfys',
            detail: 'Licensierad SvFF-tränare och Coerver Coach, utbildad inom elitfys via Hermelinen Elit Fys TEAM.',
          },
          {
            tag: '05 • RÄCKVIDD',
            title: 'Göteborg & Hela Sverige',
            detail: 'Utgår från Göteborg / Västra Götaland med uppdrag i bl.a. Luleå, Umeå, Helsingborg och Malmö.',
          },
        ],
      },
      teamSection: {
        eyebrow: 'ORGANISATION & SPECIALISTER',
        title: 'Hela DFT-teamet',
        subtitle:
          'DFT byggs som en professionell organisation med kompletterande kompetenser inom coachning, analys och internationell scouting.',
      },
      valuesSection: {
        eyebrow: 'VÄRDEGRUND',
        title: 'Åtta ord som styr varje beslut',
        values: [
          {
            word: 'Excellence',
            desc: 'Kvalitet i varje detalj – från första touch till scoutingrapport.',
          },
          {
            word: 'Passion',
            desc: 'Äkta spelglädje som driver daglig utveckling på och utanför plan.',
          },
          {
            word: 'Development',
            desc: 'Långsiktig progression framför snabba lösningar – ett steg varje dag.',
          },
          {
            word: 'Innovation',
            desc: 'Modern metodik där scanning, XRUN-data och videoanalys samspelar.',
          },
          {
            word: 'Intelligence',
            desc: 'Spelförståelse, scanning och smarta beslut i högt matchtempo.',
          },
          {
            word: 'Performance',
            desc: 'Mätbart matchlyft genom teknik, taktik, fysik och mental styrka.',
          },
          {
            word: 'Integrity',
            desc: 'Pedagogisk trygghet och ärlighet – alltid människan före spelaren.',
          },
          {
            word: 'Opportunity',
            desc: 'Konkreta vägar vidare via scouting, nätverk och Player Pathway.',
          },
        ],
      },
      partnersMediaSection: {
        eyebrow: 'EKOSYSTEM & SAMARBETEN',
        title: 'Partners som stärker plattformen',
        subtitle:
          'Genom nära samarbeten säkrar DFT kvalitet i metodik, prestationsdata, kläder och specialistutrustning.',
        extraCollaborationsLabel: 'KLUBBSAMARBETEN & SHOP:',
        extraCollaborations: [
          'Näsets SK (bl.a. målvaktsträning)',
          'Egen klubbshop via Hockeylife',
          'Analysplattform: fotbollsanalys.se',
        ],
        mediaEyebrow: 'DFT MEDIA (KOMMANDE)',
        mediaTitle: 'DFT – Beyond the Game',
        mediaDesc:
          'Vår kommande redaktionella plattform med podcast, artiklar, reflektioner, utbildningsmaterial och spelarberättelser.',
      },
    },

    contact: {
      metaTitle: 'Kontakt & Bokning | DFT – Din Fotbollstränare',
      metaDesc:
        'Skicka en målgruppsanpassad förfrågan för individuell träning, scoutinguppdrag, tränarutbildning eller partnerskap.',
      hero: {
        eyebrow: 'KONTAKT & BOKNING',
        title: 'VÄLJ DIN VÄG OCH HÖR AV DIG',
        subtitle:
          'Berätta vem du är och vad du söker så återkommer Christer och teamet med ett konkret förslag.',
      },
      roleLabel: '1. Vem är du?',
      roles: [
        {
          id: 'player',
          label: 'Spelare',
          hint: 'För dig som vill boka individuell träning, Duo, Next Level eller videoanalys.',
          interests: [
            'Individuell träning (PT)',
            'Duo / Small Group',
            'Paket (5, 10 eller 20 pass)',
            'DFT Next Level / Academy PRO',
            'Match- & videoanalys / IUP',
            'Player Pathway / Mentorskap',
          ],
        },
        {
          id: 'parent',
          label: 'Förälder',
          hint: 'Trygg och pedagogisk spelarutveckling anpassad efter ditt barns ålder och vardag.',
          interests: [
            'Individuell träning (PT)',
            'Duo-träning med kompis',
            'Paket (5, 10 eller 20 pass)',
            'Camper & Specialist Clinics',
            'Utvecklingssamtal / IUP',
          ],
        },
        {
          id: 'coach',
          label: 'Tränare',
          hint: 'Fortbildning, mentorskap eller praktiskt stöd kring metodik på träningsplan.',
          interests: [
            'Tränarutbildning (DFT-metodik)',
            'Workshop / Föreläsning',
            'Coachmentorskap',
            'Match- & spelanalys',
          ],
        },
        {
          id: 'club',
          label: 'Klubb / Akademi',
          hint: 'Lagträning, specialistpass, föreningsutveckling eller riktade scoutinguppdrag.',
          interests: [
            'Lagträning & Specialistpass (t.ex. målvakt/anfall)',
            'Föreningsutveckling & Ledarutbildning',
            'Scoutinguppdrag & Player Cards',
            'Camper & Clinics i föreningen',
          ],
        },
        {
          id: 'partner',
          label: 'Partner',
          hint: 'Kommersiella samarbeten, event eller internationella akademiprojekt.',
          interests: [
            'Kommersiellt partnerskap',
            'Internationellt akademi- eller eventprojekt',
            'Media / DFT – Beyond the Game',
          ],
        },
      ],
      form: {
        interestLabel: '2. Vad gäller förfrågan?',
        nameLabel: 'Namn *',
        namePlaceholder: 'För- och efternamn',
        emailLabel: 'E-postadress *',
        emailPlaceholder: 'namn@exempel.se',
        phoneLabel: 'Telefonnummer *',
        phonePlaceholder: '07X-XXX XX XX',
        orgOrAgeLabelPlayer: 'Spelarens ålder & nuvarande klubb',
        orgOrAgePlaceholderPlayer: 'T.ex. 15 år, Näsets SK',
        orgOrAgeLabelOrg: 'Förening / Akademi / Företag',
        orgOrAgePlaceholderOrg: 'T.ex. Föreningens eller företagets namn',
        cityLabel: 'Ort / Region',
        cityPlaceholder: 'T.ex. Göteborg, Västra Götaland',
        messageLabel: 'Berätta kort om mål och önskemål',
        messagePlaceholder:
          'Beskriv kort nuläge, önskade tider eller typ av uppdrag...',
        submitBtn: 'Skicka förfrågan',
        submittingBtn: 'Förbereder förfrågan...',
        requiredError: 'Vänligen fyll i namn, e-postadress och telefonnummer.',
        successTitle: 'Förfrågan redo att skickas!',
        successBody:
          'I denna demo-version har vi sammanställt din förfrågan. Välj att skicka direkt via din e-postklient eller WhatsApp så når du Christer omgående.',
        openEmailBtn: 'Öppna i e-post (christer@fotbollsanalys.se)',
        openWhatsappBtn: 'Skicka sammanställning på WhatsApp',
        resetBtn: 'Ändra eller skicka ny förfrågan',
      },
      direct: {
        title: 'Direktkontakt',
        subtitle:
          'Föredrar du ett snabbt samtal eller meddelande? Hör av dig direkt till Christer.',
        emailLabel: 'E-POST',
        phoneLabel: 'TELEFON',
        whatsappLabel: 'WHATSAPP',
        whatsappAction: 'Starta chatt på WhatsApp',
        coverageLabel: 'UTGÅNGSPUNKT & RÄCKVIDD',
      },
    },
  },

  en: {
    development: {
      metaTitle: 'Player Development & Performance | DFT – Din Fotbollstränare',
      metaDesc:
        'Individual football coaching, Duo, Small Group, DFT Next Level, Academy PRO, IUP, XRUN testing and match video analysis.',
      hero: {
        eyebrow: 'PLAYER DEVELOPMENT & PERFORMANCE',
        title: 'THE NEXT LEVEL FOR THE PLAYER',
        subtitle:
          'Individualized coaching, data-backed performance work and educational leadership turning technique into sharp match decisions.',
        ctaLabel: 'Book a Session',
        ctaPath: '/contact?role=player',
      },
      trainingSection: {
        eyebrow: 'DFT PLAYER DEVELOPMENT',
        title: 'Training formats built for match transfer',
        subtitle:
          'Every track adapts to age, position and ambition – anchored in SEE → THINK → ACT → reTHINK → LEARN.',
        items: [
          {
            tag: '1-ON-1',
            title: 'Individual Football Coaching',
            desc: 'Tailored 1-on-1 pitch sessions sharpening scanning, first touch, directional turns and execution under pressure.',
          },
          {
            tag: '2–6 PLAYERS',
            title: 'Duo & Small Group Training',
            desc: 'Game-realistic small group scenarios where tempo, communication and spatial awareness are challenged.',
          },
          {
            tag: 'ELITE TRACK',
            title: 'DFT Next Level & Academy PRO',
            desc: 'Structured programs for ambitious players aiming to elevate both their baseline consistency and peak performance.',
          },
          {
            tag: 'POSITIONAL',
            title: 'Goalkeeper & Position-Specific Coaching',
            desc: 'Role-specific elite training for outfield players and goalkeepers – including club work such as Näsets SK.',
          },
          {
            tag: 'STRUCTURE',
            title: 'Individual Development Plans (IUP)',
            desc: 'Clear targets, continuous follow-up and actionable habits connecting practice pitches to weekend matches.',
          },
          {
            tag: 'DIGITAL',
            title: 'DFT Online',
            desc: 'Remote analysis, guidance and structured development plans supporting players between on-pitch sessions.',
          },
        ],
      },
      performanceSection: {
        eyebrow: 'DFT PERFORMANCE',
        title: 'Measurable athletics, data and match analysis',
        subtitle:
          'Bridging elite football conditioning with XRUN performance analytics and detailed match video review via fotbollsanalys.se.',
        items: [
          {
            tag: 'XRUN & TESTING',
            title: 'Physical & Football-Specific Testing',
            desc: 'Data-driven performance profiling in collaboration with XRUN to establish clear benchmarks.',
          },
          {
            tag: 'HERMELINEN ELIT FYS',
            title: 'Speed, Explosiveness & Strength',
            desc: 'Football-specific strength, acceleration and reaction work grounded in Hermelinen Elit Fys TEAM training.',
          },
          {
            tag: 'FOTBOLLSANALYS.SE',
            title: 'Match & Video Analysis',
            desc: 'Detailed breakdown of scanning habits, movement lines and decision-making in competitive matches.',
          },
          {
            tag: '26 YRS LEADERSHIP',
            title: 'Mental Performance Development',
            desc: 'Confidence, emotional safety and reflection where mistakes become feedback – first as a human, then as a player.',
          },
        ],
      },
      packagesSection: {
        eyebrow: 'FORMATS & PACKAGES',
        title: 'Choose the pace that fits your season',
        subtitle:
          'Start with an individual evaluation session or commit to structured blocks of 5, 10 or 20 sessions.',
        packages: [
          {
            id: '5-pass',
            badge: 'STARTER BLOCK',
            name: '5-Session Development Block',
            summary: 'Ideal for identifying key habits and establishing the SEE–THINK–ACT framework.',
            points: [
              '5 individual or Duo sessions on the pitch',
              'Focused technical & tactical priorities',
              'Direct feedback for player & parents',
            ],
            cta: 'Inquire for 5 Sessions',
          },
          {
            id: '10-pass',
            badge: 'MOST POPULAR',
            name: '10-Session Performance',
            summary: 'Consistent weekly progression driving measurable improvement in match tempo.',
            points: [
              '10 tailored sessions with progress check-ins',
              'Individual Development Plan (IUP)',
              'Position-specific scenarios & video clips',
            ],
            cta: 'Inquire for 10 Sessions',
          },
          {
            id: '20-pass',
            badge: 'ELITE TRACK',
            name: '20-Session Next Level / Academy PRO',
            summary: 'Full-season progression built for academy, regional and aspiring elite players.',
            points: [
              '20 sessions across technical, physical & mental pillars',
              'Supported by XRUN data & match analysis',
              'Ongoing mentorship & pathway guidance',
            ],
            cta: 'Apply for Next Level',
          },
        ],
      },
    },

    scouting: {
      metaTitle: 'International Scouting & Player Pathway | DFT – Din Fotbollstränare',
      metaDesc:
        'IPSO certified international scouting, professional Player Cards, club assignments and Player Pathway.',
      hero: {
        eyebrow: 'INTERNATIONAL SCOUTING & PLAYER PATHWAY',
        title: 'TALENT ID, INSIGHT & CLEAR PATHWAYS',
        subtitle:
          'IPSO-certified scouting and honest career advisory building trusted bridges between players, clubs and international academies.',
        ctaLabel: 'Request Scouting Services',
        ctaPath: '/contact?role=club',
      },
      scoutingSection: {
        eyebrow: 'DFT INTERNATIONAL SCOUTING',
        title: 'Objective evaluation from pitch to report',
        subtitle:
          'Active across Sweden, Europe and Africa (including Nigeria – Lagos & Abuja – and Cameroon), DFT delivers structured talent ID.',
        regionsNote: 'Active coverage: Sweden • Europe • Africa (Nigeria & Cameroon)',
        items: [
          {
            tag: 'IPSO CERTIFIED',
            title: 'National & International Scouting',
            desc: 'Live match and tournament coverage evaluating game intelligence, decision-making, character and upside.',
          },
          {
            tag: 'DOCUMENTATION',
            title: 'Professional Player Cards & Reports',
            desc: 'Structured Player Cards and analytical scouting dossiers tailored for sporting directors, clubs and agents.',
          },
          {
            tag: 'CLUB ASSIGNMENTS',
            title: 'Club Scouting & Recruitment Support',
            desc: 'Targeted scouting mandates for clubs seeking specific positional profiles or independent second opinions.',
          },
          {
            tag: 'NETWORK',
            title: 'International Events & Partnerships',
            desc: 'Academy collaborations and international scouting events giving players credible stages to perform.',
          },
        ],
      },
      pathwaySection: {
        eyebrow: 'DFT PLAYER PATHWAY',
        title: 'Long-term career guidance in four stages',
        subtitle:
          'Supporting players, coaches and sporting directors with realistic planning, mentorship and international opportunities.',
        steps: [
          {
            step: '01 • ASSESSMENT',
            title: 'Player Analysis & Baseline',
            desc: 'Comprehensive review of strengths, match habits and growth areas via live observation, video and metrics.',
          },
          {
            step: '02 • STRATEGY',
            title: 'Career Planning & Mentorship',
            desc: 'Grounded guidance on training environments, timing and personal readiness for players and families.',
          },
          {
            step: '03 • PROFILING',
            title: 'Player Cards & Matching',
            desc: 'Clear, credible documentation communicating the player’s profile to relevant coaches and decision-makers.',
          },
          {
            step: '04 • PLACEMENT',
            title: 'Club Trials & Player Placement',
            desc: 'Facilitating international development steps, trial periods and ongoing support through our partner network.',
          },
        ],
      },
      teamSpotlight: {
        eyebrow: 'THE SCOUTING TEAM',
        title: 'Combined expertise on the touchline and in the stands',
        subtitle:
          'DFT’s scouting operations bring together Christer Andersson, Jessica Julin and Jörgen Eriksson.',
        ctaLabel: 'Meet the full team',
      },
    },

    education: {
      metaTitle: 'Football Education & Camps | DFT – Din Fotbollstränare',
      metaDesc:
        'Coach education, leadership workshops, club development, football camps and specialist clinics with DFT.',
      hero: {
        eyebrow: 'FOOTBALL EDUCATION & CAMPS',
        title: 'KNOWLEDGE THAT ELEVATES CLUBS',
        subtitle:
          'Pedagogical coach education, team culture work and specialist camps supporting volunteer leaders and academies.',
        ctaLabel: 'Inquire for Your Club',
        ctaPath: '/contact?role=coach',
      },
      clubSection: {
        eyebrow: 'DFT EDUCATION',
        title: 'For coaches, clubs and academies',
        subtitle:
          'Certified coaching credentials (SvFF, Coerver, TikiTaka) paired with 26 years of school principalship and organizational leadership.',
        pedagogyHighlightTitle: 'Pedagogy as a competitive advantage',
        pedagogyHighlightDesc:
          'Many coaches know drills; far fewer deeply understand how young and adult players learn, stay motivated and collaborate in groups. Through PEOPLE Personal Passion Performance, we bring proven educational leadership onto the training pitch.',
        items: [
          {
            tag: 'EDUCATION',
            title: 'Coach & Leadership Education',
            desc: 'Hands-on pitch and classroom modules equipping coaches with actionable tools for session design and feedback.',
          },
          {
            tag: 'METHODOLOGY',
            title: 'DFT Pedagogy & SEE–THINK–ACT',
            desc: 'Establish a clear shared development language across squads and age groups inside your club.',
          },
          {
            tag: 'LECTURES',
            title: 'Workshops & Keynotes',
            desc: 'Tailored talks for coaches, parents and boards on leadership, group dynamics and high-performance learning environments.',
          },
          {
            tag: 'CLUB SUPPORT',
            title: 'Club & Academy Development',
            desc: 'Custom partnerships ranging from focused team clinics to ongoing seasonal support for coaching staffs.',
          },
        ],
      },
      campsSection: {
        eyebrow: 'DFT CAMPS & CLINICS',
        title: 'High-tempo learning on the grass',
        subtitle:
          'Purpose-built camps and specialist clinics where every player is seen, challenged and guided.',
        items: [
          {
            tag: 'CAMP',
            title: 'Football Camps',
            desc: 'Holiday and weekend camps focused on high-quality coaching, compact groups and real game intelligence.',
          },
          {
            tag: 'CLINIC',
            title: 'Specialist Clinics',
            desc: 'Deep-dive sessions targeting first touch, scanning habits, finishing under pressure or goalkeeper fundamentals.',
          },
          {
            tag: 'ELITE',
            title: 'Elite & Positional Camps',
            desc: 'Challenging environments combining match tempo, tactical briefings and direct individual feedback.',
          },
          {
            tag: 'INTERNATIONAL',
            title: 'International Events',
            desc: 'Collaborative camps and events alongside TikiTaka Football Development and international guest coaches.',
          },
        ],
      },
    },

    about: {
      metaTitle: 'About DFT – Team, Methodology & Partners | Din Fotbollstränare',
      metaDesc:
        'Meet Christer Andersson, Jessica Julin and Jörgen Eriksson and explore DFT’s methodology and partners.',
      hero: {
        eyebrow: 'ABOUT DFT • VISION & TEAM',
        title: 'HUMAN FIRST. PLAYER SECOND.',
        subtitle:
          'We do not just train footballers – we develop people, elevate performance and create future opportunities.',
        ctaLabel: 'Contact the Team',
        ctaPath: '/contact',
      },
      founderSection: {
        eyebrow: 'FOUNDER & HEAD PERFORMANCE COACH',
        title: 'Christer Andersson',
        lead: '26 years as a school principal combined with international elite football.',
        body: 'With leadership spanning every educational stage alongside HR and group dynamics under PEOPLE Personal Passion Performance, every session starts from how the human learns, processes feedback and grows under pressure.',
        highlights: [
          { value: '26+ YRS', label: 'Principal & educational leadership' },
          { value: 'TIKITAKA', label: 'Head Instructor (autumn 2025)' },
          { value: 'IPSO', label: 'International scout in Africa & Europe' },
        ],
        credentialsTitle: 'CREDENTIALS & ASSIGNMENTS',
        credentials: [
          {
            tag: '01 • PEDAGOGY',
            title: 'Principal & Leader (PEOPLE)',
            detail: '26 years across preschool, primary, upper secondary, adult and vocational education plus HR & group dynamics.',
          },
          {
            tag: '02 • TIKITAKA',
            title: 'Head Instructor',
            detail: 'Appointed autumn 2025 (succeeding Tommy Johansson) at TikiTaka Football Development.',
          },
          {
            tag: '03 • SCOUTING',
            title: 'IPSO International Scout',
            detail: 'Certified international scout with assignments across Nigeria (Lagos & Abuja) and Cameroon.',
          },
          {
            tag: '04 • LICENSES & S&C',
            title: 'SvFF, Coerver & Elite Conditioning',
            detail: 'SvFF Licensed Coach, Coerver Coach and trained in elite physical performance via Hermelinen Elit Fys TEAM.',
          },
          {
            tag: '05 • REACH',
            title: 'Gothenburg & Nationwide',
            detail: 'Based in Gothenburg / Västra Götaland with assignments in Luleå, Umeå, Helsingborg, Malmö and abroad.',
          },
        ],
      },
      teamSection: {
        eyebrow: 'ORGANIZATION & SPECIALISTS',
        title: 'The DFT Team',
        subtitle:
          'DFT operates as a multi-disciplinary organization uniting coaching, pedagogy, analysis and international scouting.',
      },
      valuesSection: {
        eyebrow: 'CORE IDENTITY',
        title: 'Eight values guiding every session',
        values: [
          {
            word: 'Excellence',
            desc: 'Quality in every detail – from first touch to scouting report.',
          },
          {
            word: 'Passion',
            desc: 'Genuine love for football driving daily habits on every pitch.',
          },
          {
            word: 'Development',
            desc: 'Long-term growth ahead of shortcuts – one day better.',
          },
          {
            word: 'Innovation',
            desc: 'Modern pedagogy pairing scanning with XRUN data and video.',
          },
          {
            word: 'Intelligence',
            desc: 'Game awareness, scanning and smart decisions under match tempo.',
          },
          {
            word: 'Performance',
            desc: 'Measurable match transfer across technique, tactics and mind.',
          },
          {
            word: 'Integrity',
            desc: 'Pedagogical trust and honesty – the human before the athlete.',
          },
          {
            word: 'Opportunity',
            desc: 'Clear pathways forward via scouting, clubs and Player Pathway.',
          },
        ],
      },
      partnersMediaSection: {
        eyebrow: 'ECOSYSTEM & PARTNERSHIPS',
        title: 'Partners strengthening the platform',
        subtitle:
          'Strategic partnerships ensure quality across coaching methodology, performance data, teamwear and specialist gear.',
        extraCollaborationsLabel: 'CLUB COLLABORATIONS & SHOP:',
        extraCollaborations: [
          'Näsets SK (incl. goalkeeper coaching)',
          'Official club shop via Hockeylife',
          'Analysis platform: fotbollsanalys.se',
        ],
        mediaEyebrow: 'DFT MEDIA (UPCOMING)',
        mediaTitle: 'DFT – Beyond the Game',
        mediaDesc:
          'Our upcoming editorial hub featuring podcasts, reflections, educational resources and player stories.',
      },
    },

    contact: {
      metaTitle: 'Contact & Booking | DFT – Din Fotbollstränare',
      metaDesc:
        'Send an audience-tailored inquiry for individual training, scouting assignments, coach education or partnerships.',
      hero: {
        eyebrow: 'CONTACT & BOOKING',
        title: 'CHOOSE YOUR PATH & GET IN TOUCH',
        subtitle:
          'Tell us who you are and what you are looking for – Christer and the team will follow up directly.',
      },
      roleLabel: '1. Who are you?',
      roles: [
        {
          id: 'player',
          label: 'Player',
          hint: 'Looking to book 1-on-1 training, Duo, DFT Next Level or video analysis.',
          interests: [
            'Individual Coaching (PT)',
            'Duo / Small Group',
            'Session Package (5, 10 or 20)',
            'DFT Next Level / Academy PRO',
            'Match & Video Analysis / IUP',
            'Player Pathway / Mentorship',
          ],
        },
        {
          id: 'parent',
          label: 'Parent',
          hint: 'Safe, pedagogical development tailored to your child’s age and schedule.',
          interests: [
            'Individual Coaching (PT)',
            'Duo Session with a teammate',
            'Session Package (5, 10 or 20)',
            'Camps & Specialist Clinics',
            'Development Plan / IUP',
          ],
        },
        {
          id: 'coach',
          label: 'Coach',
          hint: 'Coach education, mentorship or practical methodology support on the pitch.',
          interests: [
            'Coach Education (DFT Methodology)',
            'Workshop / Lecture',
            'Coach Mentorship',
            'Match & Tactical Analysis',
          ],
        },
        {
          id: 'club',
          label: 'Club / Academy',
          hint: 'Team sessions, positional clinics, club development or scouting mandates.',
          interests: [
            'Team Training & Specialist Clinics',
            'Club & Coach Development',
            'Scouting Assignment & Player Cards',
            'Club Camps & Events',
          ],
        },
        {
          id: 'partner',
          label: 'Partner',
          hint: 'Commercial partnerships, sponsorships or international academy initiatives.',
          interests: [
            'Commercial Partnership',
            'International Academy / Event Collaboration',
            'Media / DFT – Beyond the Game',
          ],
        },
      ],
      form: {
        interestLabel: '2. What are you interested in?',
        nameLabel: 'Full Name *',
        namePlaceholder: 'First and last name',
        emailLabel: 'Email Address *',
        emailPlaceholder: 'name@example.com',
        phoneLabel: 'Phone Number *',
        phonePlaceholder: '+46 7X XXX XX XX',
        orgOrAgeLabelPlayer: 'Player Age & Current Club',
        orgOrAgePlaceholderPlayer: 'e.g. Age 15, Näsets SK',
        orgOrAgeLabelOrg: 'Club / Academy / Organization',
        orgOrAgePlaceholderOrg: 'Name of club or organization',
        cityLabel: 'City / Region',
        cityPlaceholder: 'e.g. Gothenburg, Sweden',
        messageLabel: 'Tell us briefly about your goals',
        messagePlaceholder:
          'Share current level, preferred schedule or assignment details...',
        submitBtn: 'Submit Inquiry',
        submittingBtn: 'Preparing inquiry...',
        requiredError: 'Please fill in your name, email address and phone number.',
        successTitle: 'Inquiry ready to send!',
        successBody:
          'In this demo version, we have formatted your complete inquiry. Send it directly via your email app or WhatsApp to reach Christer immediately.',
        openEmailBtn: 'Open in Email (christer@fotbollsanalys.se)',
        openWhatsappBtn: 'Send Summary via WhatsApp',
        resetBtn: 'Edit or send another inquiry',
      },
      direct: {
        title: 'Direct Contact',
        subtitle:
          'Prefer a quick call or direct message? Reach Christer directly below.',
        emailLabel: 'EMAIL',
        phoneLabel: 'PHONE',
        whatsappLabel: 'WHATSAPP',
        whatsappAction: 'Message on WhatsApp',
        coverageLabel: 'BASE & COVERAGE',
      },
    },
  },
};
