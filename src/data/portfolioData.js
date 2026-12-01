export const PROFILE = {
  name: 'BRAHMI AYUB',
  level: '3ème année informatique',
  university: 'USTHB',
  location: 'Alger, Algérie',
  email: 'brahmiayuub@gmail.com',
  socials: [
    { id: 'contact', label: 'Me contacter', href: '#contact', external: false },
    { id: 'github', label: 'GitHub', href: 'https://github.com/brahmiayuub', external: true },
    { id: 'behance', label: 'Behance', href: 'https://www.behance.net/', external: true },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/', external: true }
  ]
};

export const KPIS = [
  { value: 'USTHB', line1: '3ÈME ANNÉE INFORMATIQUE', line2: 'ALGER, ALGÉRIE' },
  { value: 'CYBER', line1: 'LINUX · RÉSEAUX', line2: 'SÉCURITÉ WEB' },
  { value: 'DESIGN', line1: 'ILLUSTRATOR · FIGMA', line2: 'IDENTITÉ & UI' }
];

export const SKILL_CARDS = [
  {
    id: 'cyber',
    variant: 'skill-card--cyber',
    code: 'SEC_01',
    title: 'Cybersécurité & Réseaux',
    desc: 'Linux, ligne de commande, bases des réseaux, analyse web et pratique CTF.',
    dockLabel: 'Outils Cybersécurité',
    dockTools: [
      { id: 'linux', title: 'Linux' },
      { id: 'bash', title: 'Bash / Terminal' },
      { id: 'owasp', title: 'OWASP / Sécurité' },
      { id: 'wireshark', title: 'Wireshark / Réseau' }
    ],
    tags: ['Linux / Bash', 'OWASP Top 10', 'Nmap & Wireshark', 'Burp Suite', 'TryHackMe']
  },
  {
    id: 'design',
    variant: 'skill-card--design',
    code: 'DSN_02',
    title: 'Design Graphique & UI',
    desc: 'Identités visuelles, affiches, typographie et maquettes d’interfaces web.',
    dockLabel: 'Outils Design Graphique',
    dockTools: [
      { id: 'ai', title: 'Adobe Illustrator' },
      { id: 'ps', title: 'Adobe Photoshop' },
      { id: 'figma', title: 'Figma' },
      { id: 'vector', title: 'Design Vectoriel' }
    ],
    tags: ['Illustrator', 'Photoshop', 'Figma', 'Branding', 'Typographie']
  },
  {
    id: 'dev',
    variant: 'skill-card--dev',
    code: 'DEV_03',
    title: 'Informatique & Dev',
    desc: 'Algorithmique, langages de programmation et développement web moderne.',
    dockLabel: 'Outils Développement',
    dockTools: [
      { id: 'html5', title: 'HTML5' },
      { id: 'css3', title: 'CSS3' },
      { id: 'js', title: 'JavaScript' },
      { id: 'code', title: 'Git / Code' }
    ],
    tags: ['HTML5 / CSS3', 'JavaScript', 'React', 'C / Python / Java', 'Git & GitHub']
  }
];

export const TOOL_TILES = [
  { id: 'linux', name: 'Linux & Bash', category: 'Système & Terminal' },
  { id: 'ai', name: 'Adobe Illustrator', category: 'Design Vectoriel', modifier: 'tool-tile__icon--ai' },
  { id: 'ps', name: 'Adobe Photoshop', category: 'Visuels & Retouche', modifier: 'tool-tile__icon--ps' },
  { id: 'figma', name: 'Figma', category: 'Interfaces UI/UX' },
  { id: 'owasp', name: 'Nmap & Burp', category: 'Analyse & Sécurité Web' },
  { id: 'code', name: 'React, HTML & CSS', category: 'Développement Web' }
];

export const JOURNEY_ITEMS = [
  {
    title: 'Licence Informatique (3ème année / L3) — USTHB',
    description:
      'Formation en informatique à l’Université des Sciences et de la Technologie Houari Boumediene : algorithmique, structures de données, systèmes d’exploitation, réseaux et bases de données.',
    meta: '3ème année (L3) · USTHB · Alger, Algérie'
  },
  {
    title: 'Apprentissage Cybersécurité',
    description:
      'Exploration continue de la sécurité informatique, administration Linux, compréhension des failles web (OWASP) et pratique sur plateformes d’entraînement.',
    meta: 'TryHackMe · Root-Me · Linux'
  },
  {
    title: 'Création Graphique & UI',
    description:
      'Conception d’affiches, logotypes, identités visuelles et maquettes d’interfaces numériques en combinant typographie moderne et grilles épurées.',
    meta: 'Illustrator · Photoshop · Figma'
  }
];
