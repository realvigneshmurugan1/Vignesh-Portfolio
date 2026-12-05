/**
 * Central portfolio data — generated from Vignesh's resume (Vignesh Murugan-Senior Principal Engineer.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'VIGNESH MURUGAN',
  displayName: 'Vignesh Murugan',
  firstName: 'VIGNESH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A VIGNESH MURUGAN ORIGINAL',
  role: 'Senior Principal Engineer',
  tagline: ['Senior Principal Engineer', 'Full-Stack', 'Cloud-Native'],
  intro:
    'Software engineer with 10+ years of experience specializing in full-stack development, microservices architecture and cloud-native solutions — building scalable applications with React, Node.js, Java and AWS.',
  yearsOfExperience: '12.4+',
  location: 'Bengaluru',
  email: 'vignesh328@gmail.com',
  phone: '+91 9629490378',
  links: {
    linkedin: 'https://www.linkedin.com/in/iamvigneshmurugan/',
    github: 'https://github.com/VigneshMurugan',
    medium: 'https://medium.com/@vignesh328',
  },
  resumePdf: '/assets/Vignesh_Murugan_Resume.pdf',
  resumeFileName: 'Vignesh_Murugan_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Vignesh Murugan',
  },
  languages: ['Tamil', 'English', 'Hindi'],
};

export const education: { school: string; place: string; degree: string; period: string; score?: string }[] = [
  {
    school: 'Birla Institute of Technology and Science',
    place: 'Remote',
    degree: 'Master of Technology — Software Systems',
    period: 'Jan 2018',
    score: 'Work Integrated Learning Program',
  },
  {
    school: 'Tamilnadu College of Engineering',
    place: 'Coimbatore',
    degree: 'Bachelor of Engineering — Computer Science and Engineering',
    period: 'May 2013',
  },
];

export const experience = [
  {
    company: 'Eli Lilly',
    role: 'Senior Principal Engineer',
    place: 'Bengaluru',
    period: 'Apr 2025 – Present',
    points: [
      'Enabling teams to unlock the full potential of AI/ML by architecting future-ready solutions that help take medical advancements to the masses.',
    ],
  },
  {
    company: 'Pluralsight India',
    role: 'Software Engineer P4',
    place: 'Bengaluru',
    period: 'Jun 2023 – Mar 2025',
    points: [
      'Leading a team of developers responsible for content creation and ingestion tools, including video transcription into multiple languages and dialects.',
      'Spearheaded microservices architecture discussions to enhance scalability and maintainability.',
      'Contributed to the development of tools for managing Guides content, improving content management efficiency by 60%.',
      'Collaborated with cross-functional teams to ensure seamless integration of services across the platform.',
    ],
  },
  {
    company: 'Twilio',
    role: 'Software Engineer (L3)',
    place: 'Bengaluru',
    period: 'Feb 2022 – Jun 2023',
    points: [
      'Developed and maintained multiple services for the Real-Time Insights team, processing Kafka streams to generate actionable statistics for end-users.',
      'Delivered a solution enabling cost-benefit analysis and resource optimization, improving process efficiency by 10%.',
      'Contributed to the design and implementation of scalable backend systems using Java and AWS.',
    ],
  },
  {
    company: 'American Express',
    role: 'Engineer II',
    place: 'Bengaluru',
    period: 'Oct 2019 – Feb 2022',
    points: [
      'As a full-stack developer, built and maintained Card Shop pages for card purchase and referral journeys, enhancing customer experience.',
      'Improved page performance and usability, resulting in 80% increased user engagement.',
    ],
  },
  {
    company: 'Enquero',
    role: 'Senior Engineer',
    place: 'Bengaluru',
    period: 'Nov 2018 – Oct 2019',
    points: [
      "Contributed to a high-impact multi-currency journey project for an Australian product company's commerce site, enabling global transactions.",
      'Ensured seamless integration and functionality across multiple currencies, driving an increase in global sales.',
    ],
  },
  {
    company: 'Medlife',
    role: 'Senior Software Engineer',
    place: 'Bengaluru',
    period: 'May 2018 – Nov 2018',
    points: [
      'Developed a tool to extract prescription details and generate a doctor database, reducing manual data entry efforts by 30%.',
    ],
  },
  {
    company: 'Wipro Digital',
    role: 'Technologist',
    place: 'Bengaluru',
    period: 'Nov 2015 – May 2018',
    points: [
      'Worked on digital transformation initiatives to ensure business continuity and revenue generation.',
      'Delivered data visualization dashboards using D3.js, improving decision-making efficiency by 50%.',
    ],
  },
  {
    company: 'Odessa Technologies',
    role: 'Senior Software Engineer',
    place: 'Bengaluru',
    period: 'Jun 2013 – Nov 2015',
    points: [
      'Enhanced leasing product features, enabling clients to generate additional revenue through innovative functionalities.',
      'Optimized database queries, reducing processing time by 80%.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'video-transcription',
    title: 'Video Transcription Tool',
    year: '2023 – Present',
    genre: 'Pluralsight India • Content Tools',
    logline: 'A tool for transcribing video into multiple languages, improving accessibility for global users.',
    stack: ['Microservices', 'Content Ingestion'],
    build: [
      'Designed and implemented a tool for video transcription into multiple languages, improving accessibility for global users.',
      'Collaborated with the team to ensure high accuracy and scalability.',
    ],
    features: [
      'Video transcription into multiple languages and dialects',
      'Part of the content creation & ingestion tooling',
      'Built for accuracy and scalability',
    ],
    metrics: [],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'real-time-insights',
    title: 'Real-Time Insights System',
    year: '2022 – 2023',
    genre: 'Twilio • Streaming • Backend',
    logline: 'Services that process Kafka streams to generate actionable insights for resource optimization.',
    stack: ['Kafka', 'Java', 'AWS'],
    build: [
      'Built and optimized services to process Kafka streams, generating actionable insights for resource optimization.',
      'Improved system reliability and reduced processing latency by 45%.',
    ],
    features: [
      'Kafka stream processing',
      'Actionable statistics for end-users',
      'Cost-benefit analysis & resource optimization',
    ],
    metrics: [
      { value: '45%', label: 'lower processing latency' },
      { value: '10%', label: 'process efficiency gain' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'multi-currency-commerce',
    title: 'Multi-Currency Commerce Platform',
    year: '2018 – 2019',
    genre: 'Enquero • Commerce • Global',
    logline: "A multi-currency feature for an Australian product company's commerce site, enabling seamless global transactions.",
    stack: ['Commerce Platform', 'Multi-Currency'],
    build: [
      'Led the development of a multi-currency feature for a commerce platform, enabling seamless global transactions.',
      'Enhanced user experience, driving 45% growth in international sales.',
    ],
    features: [
      'Multi-currency checkout journey',
      'Seamless global transactions',
      'Integration across multiple currencies',
    ],
    metrics: [{ value: '45%', label: 'growth in international sales' }],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'type-guards',
    title: 'Custom Type Guards',
    org: 'Publication • TypeScript',
    detail: 'Using Custom Type Guards for Union Types — a blog on leveraging Type Guards for Union Types.',
    laurel: 'Publication',
    link: 'https://medium.com/@vignesh328',
  },
  {
    id: 'array-to-numbers',
    title: 'Array to Numbers',
    org: 'Publication • JavaScript',
    detail: 'Converting Array to Numbers Array — a blog on converting JavaScript string arrays to number arrays.',
    laurel: 'Publication',
    link: 'https://medium.com/@vignesh328',
  },
  {
    id: 'hamming-distance',
    title: 'Hamming Distance',
    org: 'NPM Module',
    detail: 'Hamming Distance Calculator — a published module for calculating Hamming distance.',
    laurel: 'Open Source',
  },
  {
    id: 'multi-filter-array',
    title: 'Multi-Filter-Array',
    org: 'NPM Module',
    detail: 'A published module for array filtering.',
    laurel: 'Open Source',
  },
  {
    id: 'url-comparer',
    title: 'URL-Comparer',
    org: 'NPM Module',
    detail: 'A published module for URL comparison.',
    laurel: 'Open Source',
  },
];

export type Certification = { issuer: string; name: string; link: string };

/** No certifications are listed on the current resume — sections that use this hide themselves when empty. */
export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'The everyday toolkit',
    skills: [
      { name: 'JavaScript', mono: 'Js' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & data visualization',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Vue.js', mono: 'Vu' },
      { name: 'Angular', mono: 'Ng' },
      { name: 'RxJS', mono: 'Rx' },
      { name: 'D3.js', mono: 'D3' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Services & microservices',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Java', mono: 'Jv' },
      { name: 'C#.NET', mono: 'C#' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Tools',
    subtitle: 'Cloud-native delivery',
    skills: [
      { name: 'AWS', mono: 'Aw' },
      { name: 'Terraform', mono: 'Tf' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & caching',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'Aurora', mono: 'Au' },
      { name: 'Redis', mono: 'Rd' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'others',
    title: 'Others',
    subtitle: 'Beyond the code',
    skills: [
      { name: 'Digital Transformation', mono: 'Dt' },
      { name: 'Business Process Optimization', mono: 'Bp' },
      { name: 'Product Management', mono: 'Pm' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the experience, projects or publications on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  TypeScript: ['Publication: Using Custom Type Guards for Union Types'],
  JavaScript: ['Publication: Converting Array to Numbers Array', '3 published NPM modules'],
  'React.js': ['Core stack per professional summary'],
  'D3.js': ['Wipro Digital — dashboards improving decision-making efficiency by 50%'],
  'Node.js': ['Core stack per professional summary'],
  Java: ['Twilio — scalable backend systems', 'Real-Time Insights System'],
  AWS: ['Twilio — scalable backend systems', 'Real-Time Insights System'],
  SQL: ['Odessa Technologies — query optimization cut processing time by 80%'],
  'Digital Transformation': ['Wipro Digital'],
  'Business Process Optimization': ['Twilio — 10% process efficiency gain', 'Pluralsight — 60% content management efficiency'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: 'Until 2013',
    synopsis: 'Bachelor of Engineering in Computer Science and Engineering at Tamilnadu College of Engineering, Coimbatore.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'Bachelor of Engineering — Computer Science and Engineering, Tamilnadu College of Engineering, Coimbatore.',
        tags: ['B.E.', 'CSE'],
        runtime: 'May 2013',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enterprise Years',
    period: '2013 – 2018',
    synopsis: 'Leasing products at Odessa, digital transformation at Wipro Digital — and an M.Tech from BITS along the way.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Optimizer',
        description: 'Odessa Technologies — enhanced leasing product features and optimized database queries, reducing processing time by 80%.',
        tags: ['Leasing', 'SQL'],
        runtime: 'Jun 2013 – Nov 2015',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Technologist',
        description: 'Wipro Digital — digital transformation initiatives and D3.js dashboards that improved decision-making efficiency by 50%.',
        tags: ['D3.js', 'Digital Transformation'],
        runtime: 'Nov 2015 – May 2018',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'The Master',
        description: 'Master of Technology in Software Systems — Birla Institute of Technology and Science, Work Integrated Learning Program.',
        tags: ['M.Tech', 'BITS'],
        runtime: 'Jan 2018',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Going Global',
    period: '2018 – 2022',
    synopsis: 'Healthtech, global commerce and card journeys — Medlife, Enquero and American Express.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Extractor',
        description: 'Medlife — a tool to extract prescription details and generate a doctor database, cutting manual data entry by 30%.',
        tags: ['Healthtech', 'Automation'],
        runtime: 'May 2018 – Nov 2018',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Globalist',
        description: 'Enquero — multi-currency journeys for an Australian commerce site, driving 45% growth in international sales.',
        tags: ['Commerce', 'Multi-Currency'],
        runtime: 'Nov 2018 – Oct 2019',
        palette: violet,
      },
      {
        code: 'S03 E03',
        title: 'The Card Shop',
        description: 'American Express — full-stack Card Shop pages for purchase and referral journeys, with 80% increased user engagement.',
        tags: ['Full-Stack', 'Performance'],
        runtime: 'Oct 2019 – Feb 2022',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Scale & Streams',
    period: '2022 – 2025',
    synopsis: 'Real-time Kafka insights at Twilio, then leading content tooling teams at Pluralsight.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Streamer',
        description: 'Twilio — Kafka-powered Real-Time Insights services, cutting processing latency by 45%.',
        tags: ['Kafka', 'Java', 'AWS'],
        runtime: 'Feb 2022 – Jun 2023',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Lead',
        description: 'Pluralsight — leading content creation & ingestion tooling, including multi-language video transcription.',
        tags: ['Leadership', 'Microservices'],
        runtime: 'Jun 2023 – Mar 2025',
        palette: amber,
      },
    ],
  },
  {
    number: 5,
    title: 'Now Streaming',
    period: '2025 – Present',
    synopsis: 'Senior Principal Engineer at Eli Lilly — architecting AI/ML-ready solutions for medical advancement.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Architect',
        description: 'Enabling teams to unlock the full potential of AI/ML with future-ready architecture at Eli Lilly.',
        tags: ['AI / ML', 'Architecture'],
        runtime: 'Apr 2025 – Present',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Current role', title: 'Eli Lilly', detail: 'Senior Principal Engineer', palette: violet },
  { label: 'Experience', title: '12.4+ Years', detail: '8 companies • all in Bengaluru', palette: amber },
  { label: 'Biggest engagement win', title: '80%', detail: 'More user engagement — American Express', palette: crimson },
  { label: 'Fastest queries', title: '80%', detail: 'Less processing time — Odessa Technologies', palette: ocean },
  { label: 'Global growth', title: '45%', detail: 'International sales — Multi-Currency Commerce', palette: jade },
  { label: 'Lower latency', title: '45%', detail: 'Real-Time Insights System — Twilio', palette: amber },
  { label: 'Content efficiency', title: '60%', detail: 'Guides content tooling — Pluralsight', palette: crimson },
  { label: 'Better decisions', title: '50%', detail: 'D3.js dashboards — Wipro Digital', palette: ocean },
  { label: 'Postgraduate', title: 'M.Tech', detail: 'Software Systems — BITS', palette: violet },
  { label: 'Open source', title: '3 NPM Modules', detail: 'Hamming Distance • Multi-Filter-Array • URL-Comparer', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Now',
    title: 'Senior Principal Engineer',
    lines: ['Eli Lilly, Bengaluru', 'April 2025 – Present'],
    chips: ['12.4+ years'],
  },
  {
    kicker: 'Skills',
    title: 'Full-stack, cloud-native.',
    lines: ['JavaScript, TypeScript, SQL · React, Vue, Angular · Node.js, Java, C#.NET', 'AWS, Terraform · PostgreSQL, Aurora, Redis'],
    chips: ['React', 'Node.js', 'Java', 'AWS', 'TypeScript', 'PostgreSQL'],
  },
  {
    kicker: 'Career',
    title: 'Eight Companies',
    lines: ['Eli Lilly · Pluralsight · Twilio · American Express', 'Enquero · Medlife · Wipro Digital · Odessa Technologies'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['Video Transcription Tool — multi-language accessibility', 'Real-Time Insights — 45% lower latency', 'Multi-Currency Commerce — 45% international sales growth'],
  },
  {
    kicker: 'Education',
    title: 'M.Tech · Software Systems',
    lines: ['Birla Institute of Technology and Science — Jan 2018', 'B.E. Computer Science — Tamilnadu College of Engineering, 2013'],
  },
  {
    kicker: 'Community',
    title: 'Writing & Open Source',
    lines: ['2 publications on TypeScript & JavaScript', '3 published NPM modules'],
  },
];

export type ProfileId = 'vignesh' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'vignesh',
    name: 'Vignesh',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Experience & education', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • Career highlights`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • Publications & open source`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
