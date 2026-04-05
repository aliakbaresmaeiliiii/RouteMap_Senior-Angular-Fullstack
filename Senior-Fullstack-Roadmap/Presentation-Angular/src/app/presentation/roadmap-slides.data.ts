import type { RoadmapSlide } from './roadmap-slides.model';

/** GitHub `main` branch paths for deep links (matches static Presentation/index.html). */
const GH =
  'https://github.com/aliakbaresmaeiliiii/RouteMap_Senior-Angular-Fullstack/blob/main/Senior-Fullstack-Roadmap';

export const ROADMAP_SLIDES: RoadmapSlide[] = [
  {
    kind: 'hero',
    id: 'intro',
    brand: 'RouteMap',
    title: 'Senior Fullstack Roadmap',
    tagline:
      'Frontend (Angular) • Backend (NodeJS) • OOP • Algorithms • DB Queries',
    kpis: [
      { label: 'Goal', value: 'Senior-level clarity' },
      { label: 'Method', value: 'Build + verify' },
    ],
    footer:
      'Tip: Use arrow keys to navigate. Click links to open the runnable starters.',
  },
  {
    kind: 'bullet',
    id: 'structure',
    title: 'Roadmap Structure',
    items: [
      {
        lead: 'Frontend-Angular',
        text: ': Architecture, Performance, RxJS, Examples',
      },
      {
        lead: 'Backend-NodeJS',
        text: ': Auth, JWT, Sessions, Examples',
      },
      {
        lead: 'DB-Queries',
        text: ': Interview-Advanced SQL patterns + practice',
      },
      {
        lead: 'OOP and Algorithms',
        text: ': small runnable practice scripts',
      },
      {
        lead: 'Resources',
        text: ': high-signal references and standards',
      },
    ],
    footer: 'Everything is organized so developers know exactly where to start.',
  },
  {
    kind: 'bullet',
    id: 'frontend',
    title: 'Frontend-Angular',
    titleGradient: true,
    items: [
      {
        lead: 'Architecture',
        text: ': feature-first structure, routing, DI, state boundaries',
      },
      {
        lead: 'Performance',
        text: ': measure, optimize rendering, use caching carefully',
      },
      { lead: 'RxJS', text: ': cancellation, errors, operator discipline' },
      { lead: 'Examples', text: ': a runnable RxJS starter demo' },
    ],
    footer: 'Example link:',
    footerLinks: [
      {
        label: '01-rxjs-autocomplete-demo',
        href: `${GH}/Frontend-Angular/Examples/01-rxjs-autocomplete-demo/README.md`,
      },
    ],
  },
  {
    kind: 'bullet',
    id: 'backend',
    title: 'Backend-NodeJS',
    titleGradient: true,
    items: [
      {
        lead: 'Auth',
        text: ': validation, safe errors, rate limiting mindset',
      },
      {
        lead: 'JWT',
        text: ': access/refresh lifecycle, rotation + revocation',
      },
      {
        lead: 'Sessions',
        text: ': secure cookies, session lifecycle planning, CSRF awareness',
      },
      {
        lead: 'Examples',
        text: ': runnable Express JWT refresh rotation demo',
      },
    ],
    footer: 'Example link:',
    footerLinks: [
      {
        label: '01-express-jwt-refresh-demo',
        href: `${GH}/Backend-NodeJS/Examples/01-express-jwt-refresh-demo/README.md`,
      },
    ],
  },
  {
    kind: 'bullet',
    id: 'jwt-practice',
    title: 'JWT Example (What to Practice)',
    items: [
      { lead: '', text: 'Signup/Login with hashed passwords' },
      {
        lead: '',
        text: 'Access token middleware using ',
        code: 'Authorization: Bearer ...',
      },
      { lead: '', text: 'Refresh token rotation (re-use detection)' },
      { lead: '', text: 'Logout invalidation' },
    ],
    footer: 'You can extend it with DB-backed storage and real tests.',
  },
  {
    kind: 'bullet',
    id: 'db',
    title: 'DB-Queries · Interview-Advanced',
    titleGradient: true,
    items: [
      { lead: '', text: 'Window functions (top-N, running totals)' },
      { lead: '', text: 'Anti-joins via ', code: 'NOT EXISTS' },
      { lead: '', text: 'Gaps & islands' },
      { lead: '', text: 'Recursive CTEs (hierarchies)' },
      { lead: '', text: 'Interval overlap logic' },
    ],
    footer: 'Starter links:',
    footerLinks: [
      {
        label: 'Interview-Advanced README',
        href: `${GH}/DB-Queries/Interview-Advanced/README.md`,
      },
      {
        label: 'advanced-queries-postgres.sql',
        href: `${GH}/DB-Queries/Interview-Advanced/examples/advanced-queries-postgres.sql`,
      },
    ],
  },
  {
    kind: 'kpi-links',
    id: 'oop-algo',
    title: 'OOP + Algorithms (Runnable Practice)',
    titleGradient: false,
    kpis: [
      {
        label: 'OOP starter',
        href: `${GH}/OOP/oop-patterns.example.ts`,
        linkText: 'oop-patterns.example.ts',
      },
      {
        label: 'Algorithms starter',
        href: `${GH}/Algorithms/algorithm-practice.example.ts`,
        linkText: 'algorithm-practice.example.ts',
      },
    ],
    footer: 'Copy/paste and refactor to fit your own mental models.',
  },
  {
    kind: 'ordered',
    id: 'workflow',
    title: 'Suggested Learning Workflow',
    titleGradient: true,
    items: [
      'Read the track README (architecture/performance/RxJS, etc.)',
      'Open the starter code in Examples',
      'Change one dimension at a time (e.g., cancellation + error mapping)',
      'Verify with tests or measurable improvement',
      'Write notes back into the example README using the template',
    ],
    footer: 'The roadmap is designed so improvements stay incremental.',
  },
  {
    kind: 'bullet',
    id: 'contribute',
    title: 'Contribution',
    items: [
      { lead: '', text: 'Update track READMEs with best practices' },
      { lead: '', text: 'Add runnable examples or improvements to existing ones' },
      { lead: '', text: 'Keep content high-signal and well-structured' },
    ],
    footer: 'Contribution guide:',
    footerLinks: [
      {
        label: 'CONTRIBUTING.md',
        href: `${GH}/CONTRIBUTING.md`,
      },
    ],
  },
  {
    kind: 'deploy',
    id: 'deploy',
    title: 'Deploy',
    titleGradient: true,
    subtitle: 'Publish this slideshow using Firebase Hosting.',
    steps: [
      { text: 'From repo root:', code: 'firebase init hosting' },
      {
        text: 'Set public dir to:',
        code: 'Senior-Fullstack-Roadmap/Presentation',
      },
      { text: 'Deploy:', code: 'firebase deploy --only hosting' },
    ],
    footer: 'After deploy, Firebase will show a shareable URL.',
  },
];
