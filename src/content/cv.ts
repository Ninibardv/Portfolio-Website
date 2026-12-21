// CV page copy. Keep it in step with public/cv.pdf.
// Never ship invented metrics.

export const cvHeader = {
  tab: '04 — CV · FILE NO. 001',
  kicker: 'Personnel file',
  nameLines: ['Nini', 'Bardavelidze'],
  roleBefore: 'Product designer',
  roleAmp: '&',
  roleAfter: 'frontend / iOS developer',
  summary:
    'UI/UX designer and frontend developer with an IT background. I design user-centered interfaces in Figma and build them for the web, with iOS experience in Swift.',
  /** Source: images-src/cv/nini.jpg. */
  photo: '/images/cv/nini',
  stamp: ['OPEN TO', 'WORK', '2026'],
};

export interface Job {
  dates: string;
  role: string;
  company: string;
  /** Contract and work mode, e.g. 'Part-time · Hybrid'. */
  type: string;
  location: string;
  did: string[];
  tags: string[];
  color: string;
  /** "category/slug" of a related case study. */
  projectSlug?: string;
}

export const jobs: Job[] = [
  {
    dates: '2026 — NOW',
    color: '#F2B3C3',
    role: 'Frontend Developer',
    company: 'The Design Mall',
    type: 'Full-time · On-site',
    location: 'Tbilisi, Georgia',
    did: [
      'Developing and maintaining the company website',
      'Turning designs into responsive, pixel-accurate UI',
      'Improving site performance, usability and consistency',
    ],
    tags: ['Frontend', 'Responsive UI', 'Performance'],
  },
  {
    dates: '2025 — NOW',
    color: '#C3D0DC',
    role: 'UI/UX Designer',
    company: 'Upwork',
    type: 'Freelance · Remote',
    location: 'Tbilisi, Georgia',
    did: ['Client-based UI/UX projects, concept to design in Figma', 'Client communication & iteration'],
    tags: ['Figma', 'UI/UX', 'Client work'],
  },
  {
    dates: '2026',
    color: '#DCD3C3',
    role: 'UI/UX Designer',
    company: 'ROWIX',
    type: 'Part-time · Hybrid',
    location: 'Tbilisi, Georgia',
    did: [
      'User-centered interface design across platforms',
      'Building clear layouts, flows and a design system',
      'Translating business needs into intuitive user flows',
    ],
    tags: ['UI/UX', 'User flows', 'Design system'],
  },
  {
    dates: '2025 — 2026',
    color: '#F2B3C3',
    role: 'Website Optimization Specialist',
    company: 'Dressup Group',
    type: 'Full-time · On-site',
    location: 'Tbilisi, Georgia',
    did: [
      'Site operations & design management via PrestaShop',
      'Design research and analysis',
      'Landing page layout and grid planning',
    ],
    tags: ['PrestaShop', 'Research', 'Landing pages'],
  },
  {
    dates: '2024 — 2025',
    color: '#C3D0DC',
    role: 'IT Specialist',
    company: 'Ministry of Foreign Affairs of Georgia',
    type: 'Full-time · On-site',
    location: 'Tbilisi, Georgia',
    did: [
      'Operating systems / MS Windows / Active Directory',
      'Helpdesk support & user call handling',
      'Software & hardware installation and configuration',
    ],
    tags: ['Windows', 'Active Directory', 'Helpdesk'],
  },
];

export type SkillGroup = 'DESIGN' | 'WEB' | 'iOS' | 'AI' | 'IT';

export interface Skill {
  n: number;
  title: string;
  group: SkillGroup;
  tags: string[];
  description: string;
  /** Where it was used or learned. */
  usedAt?: string;
}

/** How a book looks on the shelf. Widths/offsets are % of the shelf. */
export interface SpineLook {
  bg: string;
  width: string;
  offset: string;
  /** Coloured cap on the right end. */
  capWidth: string;
  capColor?: string;
}

/** A thin sheet lying between books. */
export interface Spacer {
  spacer: true;
  width: string;
  offset: string;
  bandAt: string;
}

const P = 'var(--pink)';
const C = 'var(--paper-light)';
const B = 'var(--beige)';
const K = 'var(--ink-2)';

const book = (
  n: number,
  title: string,
  group: SkillGroup,
  tags: string[],
  look: SpineLook,
  description: string,
  usedAt?: string,
): Skill & { look: SpineLook } => ({
  n,
  title,
  group,
  tags,
  look,
  description,
  usedAt,
});

export type ShelfItem = (Skill & { look: SpineLook }) | Spacer;

export const shelf: ShelfItem[] = [
  book(1, 'Figma', 'DESIGN', ['UI design', 'Layouts', 'Design systems'], { bg: P, width: '78%', offset: '6%', capWidth: '0px' },
    'Where my interfaces start: client projects taken from concept to finished design.',
    'used for client work on Upwork'),
  { spacer: true, width: '86%', offset: '2%', bandAt: '72%' },
  book(2, 'UX Research', 'DESIGN', ['Research', 'Analysis', 'User flows'], { bg: C, width: '82%', offset: '3%', capWidth: '24px', capColor: P },
    'Design research and analysis first, then turning business needs into intuitive user flows.',
    'used at Dressup Group, ROWIX'),
  book(3, 'Wireframing & Prototyping', 'DESIGN', ['Wireframes', 'Prototypes', 'Grids'], { bg: B, width: '90%', offset: '0%', capWidth: '70px', capColor: C },
    'Flows, grids and landing page layouts, worked out before the final design.',
    'used at Dressup Group, ROWIX'),
  book(4, 'HTML, CSS, JS & React', 'WEB', ['React.JS', 'JavaScript', 'HTML & CSS'], { bg: P, width: '86%', offset: '4%', capWidth: '18px', capColor: K },
    'Turning designs into responsive, pixel-accurate UI, then improving performance, usability and consistency.',
    'used at The Design Mall'),
  { spacer: true, width: '76%', offset: '8%', bandAt: '80%' },
  book(5, 'Swift', 'iOS', ['SwiftUI', 'UIKit'], { bg: C, width: '74%', offset: '10%', capWidth: '0px' },
    'Native iOS interfaces in Swift, with both UIKit and SwiftUI.',
    'learned at TBC x USAID IT Academy'),
  book(6, 'Claude & Claude Code', 'AI', ['Claude', 'Claude Code'], { bg: B, width: '84%', offset: '2%', capWidth: '24px', capColor: P },
    'The AI tools I work with, in design and in code.'),
  book(7, 'System Admin (Azure)', 'IT', ['Azure', 'Active Directory', 'Windows'], { bg: P, width: '88%', offset: '4%', capWidth: '70px', capColor: B },
    'Operating systems, Active Directory, helpdesk support, software and hardware setup.',
    'used at the Ministry of Foreign Affairs of Georgia'),
  book(8, 'Microsoft Office', 'IT', ['Word', 'Excel', 'PowerPoint'], { bg: C, width: '96%', offset: '0%', capWidth: '0px' },
    'Everyday documents, spreadsheets and presentations.'),
];

export const education = {
  degree: 'Bachelor of Information Technology',
  school: 'Caucasus University',
  years: '2020 — 2024',
  courses: [
    { title: 'UX/UI course', school: 'SkillWill Academy', year: '2024' },
    { title: 'UI/UX course', school: 'Academy of Digital Industries', year: '2024' },
    { title: 'iOS development course', school: 'TBC x USAID IT Academy', year: '2024' },
  ],
};

export const languages: [string, string][] = [
  ['Georgian', 'Native'],
  ['English', 'B2+'],
  ['Russian', 'B2+'],
];

/** Handwritten note under the languages. */
export const alsoFluent = { kicker: 'also fluent in —', text: 'Figma, React', accent: '& Swift.' };

export const softSkills = [
  'Logical thinking',
  'Detail oriented',
  'Multi-tasking',
  'Problem solving',
  'Client communication',
  'Always learning',
];

export const cvCta = 'Like what’s in the file?';
