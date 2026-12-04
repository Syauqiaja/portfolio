// All portfolio content lives here so components stay presentational.

export const profile = {
  name: 'Ahmad Fajruddin Syauqi',
  shortName: 'Syauqi',
  role: 'Software Developer',
  location: 'Malang, Indonesia',
  email: 'fajrudinsauqi@gmail.com',
  phone: '+6289699188684',
  github: 'https://github.com/syauqiaja',
  linkedin: 'https://www.linkedin.com/in/fajruddinsyauqi',
  resume: '/resume/Resume_Syauqi_Fullstack_Developer-3.pdf',
  resumeName: 'Ahmad_Fajruddin_Syauqi_Resume.pdf',
  photo: '/images/me.jpeg',
};

export const navLinks = [
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export const heroWords = ['mobile apps', 'web platforms', 'Flutter apps', 'Android apps', 'happy users'];

// Stat tiles under the hero. `value` is counted up when the tile scrolls into view.
export const stats = [
  { value: 2, suffix: '+', label: 'Years shipping', helper: 'Mobile & web, in production', color: 'bg-sunshine', icon: 'rocket' },
  { value: 90, suffix: '%', label: 'Crash-free sessions', helper: 'Up from 58% with Flutter BLoC', color: 'bg-pink', icon: 'shield' },
  { value: 500, suffix: '+', label: 'Installs, month one', helper: 'Herbify on Google Play', color: 'bg-mint-pop', icon: 'smartphone' },
  { value: 720, suffix: '+', label: 'Teams outranked', helper: 'Top 3 capstone, Bangkit 2023', color: 'bg-navy', icon: 'award', dark: true },
];

export const techStrip = [
  'Flutter', 'Dart', 'Kotlin', 'Java', 'Laravel', 'Livewire', 'Volt', 'PHP', 'BLoC', 'Provider',
  'Coroutines', 'Dagger-Hilt', 'MySQL', 'PostgreSQL', 'Tailwind CSS', 'Firebase', 'Git', 'CI/CD',
];

export const skillGroups = [
  {
    id: 'mobile',
    label: 'Mobile',
    title: 'Cross-platform & native mobile',
    blurb: 'Flutter apps with BLoC, Provider and GetIt, plus native Android in Kotlin and Java with MVVM, Coroutines and Dagger-Hilt.',
    level: 95,
    tools: ['Flutter', 'Dart', 'BLoC', 'Provider', 'GetIt', 'Kotlin', 'Java', 'Coroutines', 'Dagger-Hilt', 'RxAndroid'],
    color: 'bg-mint-pop',
    icon: 'smartphone',
  },
  {
    id: 'web',
    label: 'Web',
    title: 'Laravel back-ends & dashboards',
    blurb: 'RESTful APIs and admin systems with Laravel, Livewire and Volt, backed by MySQL or PostgreSQL.',
    level: 88,
    tools: ['Laravel', 'Livewire', 'Volt', 'REST APIs', 'MySQL', 'PostgreSQL', 'Tailwind CSS', 'Bootstrap'],
    color: 'bg-sunshine',
    icon: 'globe',
  },
  {
    id: 'state',
    label: 'Architecture',
    title: 'State & clean architecture',
    blurb: 'Reactive state with BLoC, Provider and Flow; modular Clean Architecture that keeps big apps maintainable.',
    level: 92,
    tools: ['Clean Architecture', 'MVVM', 'Modularization', 'Coroutines Flow', 'Reactive programming'],
    color: 'bg-pink',
    icon: 'layers',
  },
  {
    id: 'ops',
    label: 'DevOps & QA',
    title: 'Automation & quality',
    blurb: 'CI/CD pipelines that cut delivery time in half, Git workflows, and tests with JUnit and PHPUnit.',
    level: 84,
    tools: ['CI/CD', 'Git workflows', 'JUnit', 'PHPUnit', 'UI testing', 'Code review'],
    color: 'bg-navy',
    icon: 'zap',
  },
];

// `art` drives the illustrated cover of each project card.
// Shown as the big spotlight above the carousel in the Work section.
export const featuredProject = {
  id: 'tybeat',
  title: 'Type Beat',
  tagline: 'Learn 10-finger typing by playing music.',
  description:
    'A rhythm typing game set in an Indonesian rice-field village. Every correct key plays a beat on calung, kendang, gong or angklung, so practice drills turn into songs. Unlock new keys level by level, keep your streak for score multipliers, and earn up to three stars per stage.',
  highlights: [
    { icon: 'sparkles', label: 'Every keystroke plays a gamelan beat' },
    { icon: 'layers', label: 'Level map that unlocks new keys step by step' },
    { icon: 'award', label: 'Stars, streak multipliers, WPM and accuracy' },
  ],
  tags: ['JavaScript', 'Canvas', 'Web Audio', 'Vite'],
  link: 'https://tybeat.fajrsyauqi.com',
  linkLabel: 'Play Type Beat',
  note: 'Best on a laptop or desktop with a physical keyboard.',
  video: { mp4: '/images/projects/tybeat-preview.mp4', webm: '/images/projects/tybeat-preview.webm' },
  poster: '/images/projects/tybeat-poster.jpg',
};

// Second spotlight in the Work section. Each game has a short looping clip
// recorded from the real game with bot players (from the yayplay repo).
export const yayplayProject = {
  id: 'yayplay',
  title: 'YayPlay',
  badge: 'New',
  tagline: 'A couch party game where your phones are the controllers.',
  description:
    'One screen (a TV, laptop or tablet) shows the game, and friends join by scanning a QR code with their phones. No app to install. Six cel-shaded 3D mini-games starring chibi kids in animal onesies, from last-kid-standing brawls to co-op cooking and a two-player garden heist.',
  highlights: [
    { icon: 'smartphone', label: 'Phones become touch joysticks, joined by QR code' },
    { icon: 'globe', label: 'Real-time rooms over a Node and Socket.IO relay' },
    { icon: 'sparkles', label: 'A new map every round, checked so it plays fair' },
  ],
  tags: ['TypeScript', 'Three.js', 'Socket.IO', 'Node.js', 'Vite'],
  link: 'https://yayplay.fajrsyauqi.com',
  linkLabel: 'Play YayPlay',
  note: 'Needs one big screen and 2 to 6 phones.',
  onesies: ['🐻', '🐸', '🦈', '🦖', '🐱', '🐰', '🐶'],
  games: [
    { id: 'bump-island', title: 'Bump Island', players: '2–6', mode: 'Party', blurb: 'Shove everyone off a shrinking island.' },
    { id: 'paint-splat', title: 'Paint Splat', players: '2–6', mode: 'Party', blurb: 'Paint the most playground in your colour.' },
    { id: 'copycat-crowd', title: 'Copycat Crowd', players: '2–6', mode: 'Party', blurb: 'Blend into the crowd, then bonk the other players.' },
    { id: 'pillow-fight', title: 'Pillow Fight', players: '2', mode: 'Duel', blurb: 'Knock your opponent off the bed.' },
    { id: 'kitchen-rush', title: 'Kitchen Rush', players: '2–4', mode: 'Co-op', blurb: 'Only the Caller sees the orders, so the kitchen runs on shouting.' },
    { id: 'map-and-runner', title: 'Map & Runner', players: '2', mode: 'Co-op', blurb: 'Sneak through a hedge maze while your partner works the cameras.' },
  ].map((g) => ({
    ...g,
    video: `/images/projects/yayplay/${g.id}.mp4`,
    poster: `/images/projects/yayplay/${g.id}.jpg`,
  })),
};

export const projects = [
  {
    id: 'herbify',
    title: 'Herbify Telemedicine',
    category: 'Mobile',
    description:
      'Herbal telemedicine platform for Indonesia with ML image classification. Moved from MVVM to modular Clean Architecture. Top 3 Bangkit capstone, funded IDR 140M by Google & Dikti.',
    tags: ['Kotlin', 'Clean Arch', 'ML', 'MVVM'],
    link: 'https://play.google.com/store/apps/details?id=com.herbify.herbifyapp',
    linkLabel: 'Google Play',
    art: { bg: 'bg-mint-wash', blob: 'bg-mint-pop', accent: 'bg-teal', emoji: '🌿' },
  },
  {
    id: 'vrlab',
    title: 'VRLaboratory LMS',
    category: 'Web',
    description:
      'VR-integrated learning management system built with Laravel Volt and Tailwind CSS, enabling immersive lab simulations on a RESTful API back-end.',
    tags: ['Laravel', 'Volt', 'VR', 'API'],
    link: 'http://vrlaboratory.bio',
    linkLabel: 'vrlaboratory.bio',
    art: { bg: 'bg-wash', blob: 'bg-sunshine', accent: 'bg-navy', emoji: '🥽' },
  },
  {
    id: 'virulearn',
    title: 'Virulearn',
    category: 'Web',
    description:
      'Interactive virus-education LMS built with Inovasiin.Id. Responsive UI with Bootstrap and Laravel Livewire for dynamic content.',
    tags: ['Livewire', 'Bootstrap'],
    link: 'https://virulearn.com',
    linkLabel: 'virulearn.com',
    art: { bg: 'bg-[#ffe4e1]', blob: 'bg-pink', accent: 'bg-charcoal', emoji: '🦠' },
  },
  {
    id: 'plantelligence',
    title: 'Plantelligence',
    category: 'Web',
    description:
      'Interactive digital flipbook with Laravel Livewire for real-time rendering and TurnJS page-turn animations.',
    tags: ['Laravel', 'Livewire', 'TurnJS'],
    link: 'https://plantelligence.bio',
    linkLabel: 'plantelligence.bio',
    art: { bg: 'bg-[#e6f0ff]', blob: 'bg-mint-pop', accent: 'bg-teal', emoji: '📖' },
  },
];

export const experience = [
  {
    company: 'Galaxy Property',
    logo: '/images/companies/galaxy-property.jpg',
    role: 'Software Developer',
    period: 'Oct 2024 — Present',
    current: true,
    color: 'bg-mint-pop',
    points: [
      'Improved crash-free sessions from 58% to 90% using Flutter BLoC.',
      'Built RESTful APIs and admin systems with Laravel Livewire.',
      'Cut development time by 50% through CI/CD automation.',
    ],
  },
  {
    company: 'Aliflammim',
    logo: '/images/companies/aliflammim.png',
    logoDark: true,
    role: 'Software Developer · Remote',
    period: 'Sept 2024 — June 2025',
    color: 'bg-sunshine',
    points: [
      'Led a team of 3 building a Kuwait Quran app with Flutter.',
      'Implemented Provider and BLoC state management patterns.',
      'Coordinated sprints and code reviews for on-time delivery.',
    ],
  },
  {
    company: 'Campaign.com',
    logo: '/images/companies/campaign.jpg',
    role: 'Android Developer',
    period: 'Jan 2024 — Jan 2025',
    color: 'bg-pink',
    points: [
      'Halved page load time using Coroutines and Flow.',
      'Implemented JUnit tests and cloud messaging features.',
      'Applied best practices with Kotlin, Java and Dagger-Hilt.',
    ],
  },
  {
    company: 'Herbify Indonesia',
    logo: '/images/companies/herbify.jpg',
    role: 'Founder & Android Developer',
    period: 'July 2023 — June 2024',
    color: 'bg-navy',
    dark: true,
    points: [
      'Published an app with 500+ installs in its first month.',
      'Integrated RESTful APIs and JSON data handling.',
    ],
  },
];

export const education = [
  {
    institution: 'State University of Malang',
    degree: 'Bachelor of Computer Science',
    period: '2020 — 2024',
    highlight: 'GPA 3.88 / 4.00',
    tags: ['Data Structures & Algorithms', 'Databases', 'Operating Systems', 'Network Security'],
    color: 'bg-mint-pop',
    icon: 'graduation',
  },
  {
    institution: 'Bangkit Academy',
    degree: 'Mobile Developer Cohort',
    period: 'Feb — July 2023',
    highlight: 'Graduated with Distinction · Best Presenter in Judging Round',
    link: 'https://drive.google.com/file/d/1FiU1ONEX-gH2JZHKMGJ98xOr-tF1RwPK/view?usp=drive_link',
    color: 'bg-sunshine',
    icon: 'award',
  },
  {
    institution: 'Djarum Beasiswa Plus',
    degree: 'Djarum Foundation Scholarship',
    period: 'Sept 2022 — Aug 2023',
    tags: ['Leadership', 'Communication', 'Teamwork', 'Problem solving'],
    color: 'bg-pink',
    icon: 'sparkles',
  },
];

export const achievement = {
  title: 'Top 3 Best Capstone Project',
  event: 'Bangkit Academy 2023',
  points: ['Outranked 720+ competing teams', 'Secured IDR 140M funding from Google & Dikti', 'Led a team of 6'],
  link: 'https://drive.google.com/file/d/1rFWcWzdpRQpg781YKZZPdWSyP5ljMyxB/view?usp=drive_link',
};

// Short, factual answers about Syauqi. Shown in the FAQ section and mirrored in
// public/index.html (FAQPage structured data and the no-JS fallback) and
// public/llms.txt so search engines and AI assistants can quote them.
// src/seo.test.js fails if the questions drift out of sync.
export const faqs = [
  {
    q: 'Who is Ahmad Fajruddin Syauqi?',
    a: 'Ahmad Fajruddin Syauqi (Syauqi) is a software developer based in Malang, Indonesia. Syauqi builds mobile apps with Flutter and native Android (Kotlin, Java) and web platforms with Laravel. Syauqi has worked as a Software Developer at Galaxy Property since October 2024 and holds a Bachelor of Computer Science from State University of Malang (GPA 3.88/4.00).',
  },
  {
    q: 'What technologies does Syauqi work with?',
    a: 'Flutter and Dart with BLoC, Provider and GetIt; native Android in Kotlin and Java with MVVM, Coroutines, Flow and Dagger-Hilt; Laravel, Livewire and Volt for REST APIs and admin dashboards on MySQL or PostgreSQL; plus Clean Architecture, CI/CD, JUnit and PHPUnit. For browser games, Syauqi uses TypeScript, Three.js, Socket.IO and Node.js.',
  },
  {
    q: 'What projects has Syauqi built?',
    a: 'YayPlay, a couch party game where phones are the controllers (yayplay.fajrsyauqi.com); Type Beat, a rhythm game for learning 10-finger typing (tybeat.fajrsyauqi.com); Herbify, an herbal telemedicine Android app with ML image classification; VRLaboratory, a VR-integrated learning management system; Virulearn, a virus-education LMS; and Plantelligence, an interactive digital flipbook.',
  },
  {
    q: 'What results has Syauqi delivered?',
    a: 'At Galaxy Property, Syauqi raised crash-free sessions from 58% to 90% with Flutter BLoC and cut development time by 50% with CI/CD automation. At Campaign.com, Syauqi halved page load time with Coroutines and Flow. Syauqi also led a team of 3 building a Quran app for Kuwait at Aliflammim and shipped Herbify to 500+ installs in its first month.',
  },
  {
    q: 'What awards has Syauqi received?',
    a: 'Syauqi\'s Herbify team placed Top 3 Best Capstone Project at Bangkit Academy 2023, out of more than 720 teams, and secured IDR 140 million in funding from Google and Dikti. Syauqi also graduated from Bangkit Academy with distinction, was named Best Presenter in the judging round, and received a Djarum Beasiswa Plus scholarship.',
  },
  {
    q: 'Is Syauqi available for work, and how do I get in touch?',
    a: 'Yes, Syauqi is open to new projects, remote or in Malang, Indonesia. Get in touch through the contact section of fajrsyauqi.com, on LinkedIn at linkedin.com/in/fajruddinsyauqi, or see Syauqi\'s code on GitHub at github.com/syauqiaja.',
  },
];
