/**
 * DFT – DIN FOTBOLLSTRÄNARE CONTENT & ASSET CONFIGURATION
 * All external demo photos are curated Unsplash football photography verified
 * for visual clarity and aspect ratio.
 * To swap to final client assets, replace the URL strings below with local
 * paths inside /public/images/ (e.g. '/images/hero-action.jpg').
 */

export interface TeamMember {
  id: string;
  name: string;
  roleSv: string;
  roleEn: string;
  summarySv: string;
  summaryEn: string;
  credentialsSv: string[];
  credentialsEn: string[];
  image: string;
}

export interface SiteConfig {
  brandShort: string;
  brandName: string;
  tagline: string;
  mantra: string;
  tikitakaMotto: string;
  city: string;
  reachSv: string;
  reachEn: string;
  email: string;
  primaryPhone: string;
  primaryPhoneHref: string;
  secondaryPhone: string;
  secondaryPhoneHref: string;
  whatsappUrl: string;
  partners: Array<{
    name: string;
    roleSv: string;
    roleEn: string;
  }>;
  images: {
    // Swap to '/images/hero-pitch.jpg' for production
    heroBg: string;
    // Swap to '/images/card-development.jpg'
    glassDevelopment: string;
    // Swap to '/images/card-scouting.jpg'
    glassScouting: string;
    // Swap to '/images/pillar-development.jpg'
    pillarDevelopment: string;
    // Swap to '/images/pillar-scouting.jpg'
    pillarScouting: string;
    // Swap to '/images/pillar-education.jpg'
    pillarEducation: string;
    // Swap to '/images/team-christer.jpg' when final portrait arrives
    teamChrister: string;
    // Contact page hero background
    contactHero: string;
    // Swap to '/images/team-jessica.jpg'
    teamJessica: string;
    // Swap to '/images/team-jorgen.jpg'
    teamJorgen: string;
  };
  team: TeamMember[];
}

export const siteConfig: SiteConfig = {
  brandShort: 'DFT',
  brandName: 'Din Fotbollstränare',
  tagline: 'Developing People. Developing Players. Creating Opportunities.',
  mantra: 'DREAM • REPEAT • ACHIEVE',
  tikitakaMotto: 'One Day Better – First as a human being, then as a player',
  city: 'Göteborg / Västra Götaland',
  reachSv: 'Göteborg • Hela Sverige • Internationellt',
  reachEn: 'Gothenburg • Across Sweden • International',
  email: 'christer@fotbollsanalys.se',
  primaryPhone: '+46 73 313 71 30',
  primaryPhoneHref: 'tel:+46733137130',
  secondaryPhone: '+46 708 23 67 10',
  secondaryPhoneHref: 'tel:+46708236710',
  whatsappUrl: 'https://wa.me/46733137130',

  partners: [
    {
      name: 'TikiTaka Football Development',
      roleSv: 'Internationell metodik & Head Instructor',
      roleEn: 'International methodology & Head Instructor',
    },
    {
      name: 'XRUN',
      roleSv: 'Datadriven prestationsanalys',
      roleEn: 'Data-driven performance analytics',
    },
    {
      name: 'Kappa Team Sverige',
      roleSv: 'Officiell klädpartner',
      roleEn: 'Official apparel partner',
    },
    {
      name: 'ONEGRIP',
      roleSv: 'Utrustning & målvaktshandskar',
      roleEn: 'Equipment & goalkeeper gloves',
    },
  ],

  images: {
    heroBg:
      'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1920&q=85',
    glassDevelopment:
      'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=640&q=80',
    glassScouting:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=640&q=80',
    pillarDevelopment:
      'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=1200&q=85',
    pillarScouting:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=85',
    pillarEducation:
      'https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=85',
    teamChrister: '/images/originals/christer_anderssonbild.jpeg',
    contactHero:
      'https://images.unsplash.com/photo-1607417308151-cd5c149775b0?auto=format&fit=crop&w=1600&q=85',
    teamJessica:
      'https://images.unsplash.com/photo-1527950510183-9112f2b9c5e5?auto=format&fit=crop&w=900&q=85',
    teamJorgen:
      'https://images.unsplash.com/photo-1546608235-3310a2494cdf?auto=format&fit=crop&w=900&q=85',
  },

  team: [
    {
      id: 'christer-andersson',
      name: 'Christer Andersson',
      roleSv: 'Grundare • Head Performance Coach & Head Scout',
      roleEn: 'Founder • Head Performance Coach & Head Scout',
      summarySv:
        'Kombinerar 26 års erfarenhet som rektor och ledare med internationell tränar- och scoutingkompetens.',
      summaryEn:
        'Combines 26 years as a school principal and leader with international coaching and scouting expertise.',
      credentialsSv: [
        'Head Instructor – TikiTaka Football Development',
        'IPSO-certifierad internationell scout',
        'SvFF-licensierad tränare & Coerver Coach',
      ],
      credentialsEn: [
        'Head Instructor – TikiTaka Football Development',
        'IPSO Certified International Scout',
        'SvFF Licensed Coach & Coerver Coach',
      ],
      image: '/images/originals/christer_anderssonbild.jpeg',
    },
    {
      id: 'jessica-julin',
      name: 'Jessica Julin',
      roleSv: 'DFT Scouting & Specialistkompetens',
      roleEn: 'DFT Scouting & Specialist Coach',
      summarySv:
        'En central del i DFT:s nationella och internationella scouting- och utvecklingsorganisation.',
      summaryEn:
        'A core member of DFT’s national and international scouting and player development team.',
      credentialsSv: [
        'Internationell scouting & talangbedömning',
        'Spelarutveckling & spelarvägledning',
      ],
      credentialsEn: [
        'International scouting & talent identification',
        'Player development & pathway advisory',
      ],
      image:
        'https://images.unsplash.com/photo-1527950510183-9112f2b9c5e5?auto=format&fit=crop&w=900&q=85',
    },
    {
      id: 'jorgen-eriksson',
      name: 'Jörgen Eriksson',
      roleSv: 'DFT Scouting & Utvecklingsteam',
      roleEn: 'DFT Scouting & Development Team',
      summarySv:
        'Stärker DFT:s scoutingnätverk, spelarutvärdering och långsiktiga spelarvägar.',
      summaryEn:
        'Strengthens DFT’s scouting network, player evaluation, and long-term pathway guidance.',
      credentialsSv: [
        'Matchanalys & scoutinguppdrag',
        'Klubb- och akademisamarbeten',
      ],
      credentialsEn: [
        'Match evaluation & scouting assignments',
        'Club & academy partnerships',
      ],
      image:
        'https://images.unsplash.com/photo-1546608235-3310a2494cdf?auto=format&fit=crop&w=900&q=85',
    },
  ],
};
