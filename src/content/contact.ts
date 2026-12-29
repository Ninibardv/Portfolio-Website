// Contact page copy.

export const contactHero = {
  intro: "ok, you've opened every folder -",
  titleBefore: "let's make",
  titleAccent: 'something.',
};

/** Hero postage stamp and its postmark, which shows the current time in `timeZone`. */
export const postage = {
  country: 'GEORGIA',
  lines: ['Open to', 'work'],
  ringTop: 'TBILISI · GEORGIA',
  ringBottom: 'MY TIME NOW',
  zone: 'GMT+4',
  timeZone: 'Asia/Tbilisi',
  spoken: 'Open to work. Based in Tbilisi, Georgia, GMT+4.',
};

export const flyer = {
  label: 'Available for work',
  titleBefore: 'designer',
  titleAmp: '&',
  titleAfter: 'developer',
  body: 'Apps, websites and design systems\u00a0- designed and built by one person. Take my number with you.',
};

export interface ContactTab {
  kind: string;
  value: string;
  action: 'copy' | 'open';
  /** Text to copy (defaults to `value`) or URL to open. */
  href?: string;
  toast: [title: string, note: string];
}

export const contactTabs: ContactTab[] = [
  { kind: 'EMAIL', value: 'ninibardavelidze@gmail.com', action: 'copy', toast: ['Email copied', "it's in your pocket now"] },
  { kind: 'PHONE', value: '+995 514 70 77 88', action: 'copy', toast: ['Number copied', 'call me maybe?'] },
  { kind: 'LINKEDIN', value: '/in/ninibardavelidze', action: 'open', href: 'https://www.linkedin.com/in/ninibardavelidze/', toast: ['Opening LinkedIn…', "let's connect"] },
  { kind: 'GITHUB', value: '@Ninibardv', action: 'open', href: 'https://github.com/Ninibardv', toast: ['Opening GitHub…', 'peek at the code'] },
];

export interface Topic {
  label: string;
  prompt: string;
}

export const topics: Topic[] = [
  { label: 'Full-time role', prompt: "Tell me about the role, the team and what you're building…" },
  { label: 'Freelance project', prompt: "What's the project, the timeline and the budget range?" },
  { label: 'iOS app', prompt: 'What should the app do, and who is it for?' },
  { label: 'Website', prompt: "What's the site for, and do you have a brand already?" },
  { label: 'Collab', prompt: 'What are you making - and where do I come in?' },
  { label: 'Just hi', prompt: 'Hi! …' },
];

export const defaultTopic = 'Freelance project';

export const letter = {
  greeting: 'dear Nini,',
  namePlaceholder: 'Nino from Studio X',
  emailPlaceholder: 'nino@studio.com',
  sentTitle: "Letter's in the mail.",
  sentNote: "thanks - I'll write back soon.",
  /** No form service set up: the visitor's mail app takes the letter. */
  handoffTitle: 'Almost posted.',
  handoffNote: 'your mail app should open with the letter - just press send.',
  handoffFallback: 'no mail app? write to',
};

/**
 * Where the letter is delivered, from .env.local (or Vercel env vars). Either one works:
 *   VITE_WEB3FORMS_KEY=xxxxxxxx-xxxx-...   access key from web3forms.com (no account needed)
 *   VITE_FORMSPREE_ID=abcdwxyz             the part after /f/ in a Formspree endpoint
 * With neither set, the letter opens the visitor's mail app instead.
 */
export const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
export const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;
