# Portfolio — "My work into folders" · Design handoff

Personal portfolio + CV site for a **Product (UI/UX) designer who is also a Frontend & iOS developer**.
Concept: the whole site is a paper desk — folders, polaroids, tape, a lanyard badge, a bookshelf, a tear-off flyer and a letter.

The `design/` folder holds the approved mockups (`*.dc.html`). They are **visual reference only**: they were made in a design canvas and load a runtime (`support.js`) that is not included, so open them in an editor and read the markup/styles — don't try to run them. Every colour, size, shadow and animation value below was taken from those files.

---

## 1. Stack

| Need | Choice |
|---|---|
| Build | Vite + React + TypeScript |
| Routing | React Router (data router) |
| Motion | `motion` (Motion for React, formerly Framer Motion) — springs, `layoutId`, `AnimatePresence`, `drag`, `whileInView` |
| Smooth scroll (optional) | Lenis |
| Styles | CSS Modules + one `tokens.css` with CSS variables (or Tailwind with the tokens in the theme — pick one, don't mix) |
| Fonts | Google Fonts (see §3) |
| Deploy | Vercel or Netlify |

## 2. Routes

| Route | Mockup | Notes |
|---|---|---|
| `/` | `Main.dc.html` | marquee, header, hero + badge, folder stack, contact teaser, footer |
| `/work/:category` | `Work-UIUX.dc.html` | grid of project folders; categories: `product-design`, `frontend`, `ios` (same template) |
| `/work/:category/:slug` | `Project.dc.html` | case study |
| `/cv` | `CV.dc.html` | personnel file, experience timeline, skill bookshelf |
| `/contact` | `Contact.dc.html` | tear-off flyer + letter |

Header on every inner page: name (→ `/`) · Work · CV · **Let's talk** pill (→ `/contact`). Home header is a 3-column grid (`1fr auto 1fr`) with the nav exactly centred.

## 3. Design tokens

```css
:root {
  /* paper & ink */
  --paper: #EFE9DF;        /* page ground, with 6px dot grain: radial-gradient(rgba(60,45,30,.07) 1px, transparent 1px) */
  --paper-light: #FBF7F1;  /* polaroids, sheets, letter, cards */
  --paper-2: #F4EFE6;      /* second sheet */
  --rule: #E7E0D4;         /* notebook lines */
  --ink: #1E1C1A;
  --ink-2: #2A2826;        /* dark folder */
  --ink-soft: #3A3631;
  --muted: #5E5850;        /* mono labels (passes 4.5:1 on paper) */

  /* folders / accents */
  --beige: #DCD3C3;        /* 01 Product design */
  --pink: #F2A7C3;         /* brand accent, marquee, badge */
  --pink-soft: #EBC6CC;    /* 02 Frontend */
  --pink-deep: #B23A6B;    /* text accent on paper */
  --pink-envelope: #E795B5;
  --blue: #C3D0DC;         /* 03 iOS, skills shelf panel */
  --lilac: #B9A8E8;        /* star sticker */
  --note-yellow: #FFF3A8;

  /* type */
  --f-display: 'Archivo Black', sans-serif;          /* big headlines, folder titles */
  --f-serif: 'Instrument Serif', serif;               /* italic accents, section titles */
  --f-soft: 'Bricolage Grotesque', system-ui, sans-serif; /* book spines, flyer headline (weight 500) */
  --f-mono: 'Space Mono', monospace;                  /* labels, tabs, meta */
  --f-hand: 'Caveat', cursive;                        /* handwritten notes, captions */
  --f-body: 'Inter', system-ui, sans-serif;

  /* motion */
  --ease-out: cubic-bezier(.22, 1, .36, 1);           /* everything that settles */
  --ease-in: cubic-bezier(.5, 0, .75, 0);             /* tear-off falling */

  /* shadows (paper) */
  --shadow-paper: 0 14px 24px -12px rgba(40,25,15,.35);
  --shadow-folder: inset 0 1px 0 rgba(255,255,255,.55), 0 -14px 26px -16px rgba(40,25,15,.45), 0 22px 34px -24px rgba(40,25,15,.4);
  --shadow-tab: inset 0 1px 0 rgba(255,255,255,.45), 0 -8px 16px -10px rgba(40,25,15,.4);
}
```

Google Fonts URL:
`https://fonts.googleapis.com/css2?family=Archivo+Black&family=Instrument+Serif:ital@0;1&family=Space+Mono:wght@400;700&family=Caveat:wght@500;700&family=Inter:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500&display=swap`

Layout: content `max-width: 1280px`, side padding 40px; section dividers `1.5px solid rgba(30,28,26,.14)`; buttons are pills, min-height 44–48px.

## 4. Components

### Paper primitives (`components/paper/`)
- **Polaroid** — `--paper-light`, padding `9px 9px 0`, Caveat caption 19px, `rotate` prop (-7…6deg), `--shadow-paper`.
- **PaperLabel** — mono 11px uppercase, pink tape strip on top (`rgba(242,167,195,.8)`, 44×16, rotate -3deg).
- **Tape**, **Pushpin** (18px `--pink-deep` dot with inset shadow), **StarSticker** (4-point star SVG).
- **Placeholder** — diagonal stripes `repeating-linear-gradient(135deg,#D6CEC1 0 10px,#CFC6B8 10px 20px)` until real photos exist.
- **Barcode** — `repeating-linear-gradient(90deg, …)`.

### Home
- **Marquee** — pink band, Archivo Black 18px, `[NAME] ✶ PRODUCT DESIGNER ✶ FRONTEND ✶ iOS DEVELOPER ✶`, 28s linear loop. It sits above the badge (`z-index: 5`) with a soft bottom shadow — the lanyard comes out from behind it.
- **Hero** — Caveat intro line (rotate -2deg), H1 `I design it, *then* I ship it.` (Archivo Black, "then" in Instrument Serif italic `--pink-deep`), body copy, two pill CTAs.
- **Badge** = `Lanyard` (34px black strap, vertical mono text in pink) → `Hook` (metal SVG: crimp, swivel, ring, lobster clasp with a grey linear gradient) → `Sleeve` (clear vinyl holder: `rgba(255,255,255,.32)`, white border, slot + two holes at top, diagonal gloss overlay) → `IdCard` (pink, photo with dashed stamp frame, barcode, "your new favorite / DESIGNER / & developer", mono meta, signature line). The whole assembly sways from the strap's top: rotate -2.5deg ↔ 1.5deg, 6s ease-in-out. **Upgrade in code:** Motion `drag` + `useSpring` so visitors can pull the card and it springs back.
- **FolderStack** — 4 folders: 01 Product design (beige, tab left), 02 Frontend (pink-soft, tab at 26%), 03 iOS (blue, tab right), 04 About & CV (ink, tab at 18%).
  - Each folder body is 300px tall; folders 2–4 overlap the previous one by `-180px`, so only tab + title strip show (collapsed).
  - Two paper sheets peek out above each body (z-index -1), plus a 1px white crease 12px from the top.
  - Peeks per folder: 2 polaroids + 1 PaperLabel, placed so they never cover that folder's own tab.
  - **Hover:** hovered folder `y: -10`, every folder after it `y: +160` (expands), its peeks `y: -36`, description fades in (opacity 0→1, y 10→0). Duration .8–.9s, `--ease-out`. In React use a `hoveredIndex` state + Motion springs (`stiffness ~200, damping ~28`) instead of CSS sibling selectors.
  - On scroll into view: `whileInView` + `staggerChildren` so the folders slide up one after another.
  - Click → `/work/:category` with a shared `layoutId` from folder to page.
- **ContactTeaser** — "and that's *a wrap.*" + envelope with a note card → `/contact`.

### Work grid (`/work/:category`)
- Filter pills (All · Mobile apps · Web · Design systems).
- **FolderCard** — back panel + tab, two inner sheets, peeks (polaroid, phone, yellow sticky), front pocket with number / meta / name. Hover: peeks `y: -26`, front pocket `y: +6`. Six pastel pairs: `#F7C9D4/#F2B3C3, #8FB3A4/#A9C6B9, #F3B26B/#F7CB93, #EFC85C/#F4D98A, #D9A3E8/#E8BEF2, #8CC9E8/#B4DEF2`.
- "Other folders" tab row at the bottom.

### Case study (`/work/:category/:slug`)
Opened folder (tab "PROJECT 01" + `#F7E1E6` body). Sections, in order: title + meta grid (Role, Timeline, Platform, Team, Tools) → hero image with "the problem" note → 01 Overview (+ "What I owned" checklist card) → 02 Problem & goals (3 dark goal cards) → 03 Research (method chips + 3 ruled-paper insight cards) → 04 Process (4 polaroids) → 05 Solution (phone mockups alternating left/right with decision notes) → 06 Design system (swatches + type) → 07 Results (3 outlined metric cards) → 08 Reflection (yellow note) → Back to folder / Next project.

### CV (`/cv`)
- Dark "personnel file" header: name, role, summary, Download PDF + Get in touch, photo polaroid, "OPEN TO WORK" stamp.
- **Experience timeline** — dashed vertical line; each job is a paper card with a coloured tab holding the dates; role, company, type; "What I did" bullets; tool tags; "See related project →".
- **Skill bookshelf** — blue folder panel (`--blue`) with tab "02 — SKILLS".
  - Left: title "*My skill* shelf." + a ruled notebook card (pink tape) showing the selected book: group chip, VOL. n, title, description, tags, handwritten years.
  - Right: horizontal book spines of varied widths/offsets (pink / paper-light / beige), a number band on the left of each spine (contrasting colour, same font as the title), small mono tags on the right end, thin "sheet" spacers, two leaning books on the left, all standing on a cream shelf plank with a shadow.
  - Spine font: Bricolage Grotesque 500, ~24px.
  - Hover: book `x: -14`. Click: selected book `x: -36` + ink outline, detail card swaps (`AnimatePresence`).
- Education / Languages (yellow note) / Recognition cards, pink CTA band.

### Contact (`/contact`)
- Hero "let's make *something.*" + "Available from [date]" stamp, location, reply time.
- **TearOffFlyer** (left, "Quick way · take a tab ↓"): pinned paper, "AVAILABLE FOR WORK" boxed label, "designer **&** developer" in Bricolage 500, one line of copy. Six vertical tabs: Email, Phone, Telegram, LinkedIn, GitHub, Behance.
  - Tab hover: rotate 3deg, y 4. Click: tear animation (rotate → 24deg, translate (40px, 280px), fade, .7s `--ease-in`), a torn stub stays in its slot, toast ("EMAIL COPIED — it's in your pocket now").
  - Email/phone → `navigator.clipboard.writeText`; others → open link in a new tab. "Put the tabs back" resets.
  - **Upgrade in code:** `drag="y"` on a tab — tear only when pulled past a threshold.
- **Letter** (right, "Or write me a letter · pick a label first"): topic tags (Full-time role, Freelance project, iOS app, Website, Collab, Just hi) → selected tag sticks to the letter corner as "RE: …" (stick animation). Message placeholder changes per topic. Ruled-paper letter inside a pink envelope; "Seal & send" button with a heart icon → sent state ("Letter's in the mail.") → "Write another".
  - Hook the form to a real endpoint (Formspree / Resend / a serverless function).

## 5. Content model (`src/content/`)

```ts
type Category = 'product-design' | 'frontend' | 'ios';

interface Project {
  slug: string; category: Category; number: string; title: string;
  tagline: string; meta: string; year: number; colors: [back: string, front: string];
  role: string; timeline: string; platform: string; team: string; tools: string[];
  cover: string; overview: string; owned: string[]; problem: string; goals: string[];
  research: { methods: string[]; insights: string[] };
  process: { title: string; image: string }[];
  screens: { title: string; image: string; why: string; beforeAfter?: string }[];
  results: { value: string; label: string }[];
  reflection: string;
}

interface Job { dates: string; role: string; company: string; type: string; did: string[]; tags: string[]; color: string; projectSlug?: string }
interface Skill { n: number; title: string; group: 'DESIGN' | 'FRONTEND' | 'iOS' | 'TOOLBOX'; tags: string[]; description: string; years: string }
interface ContactTab { kind: string; value: string; action: 'copy' | 'open'; href?: string; toast: [string, string] }
```

All `[BRACKETED]` text in the mockups is placeholder copy — replace with real content. Never ship invented metrics.

## 6. Folder structure

```
src/
  app/            router.tsx, Layout.tsx (header, page transitions)
  components/
    paper/        Polaroid, PaperLabel, Tape, Pushpin, StarSticker, Placeholder, Barcode
    home/         Marquee, Hero, Badge/{Lanyard,Hook,Sleeve,IdCard}, FolderStack, Folder, ContactTeaser
    work/         FolderCard, FilterPills
    case/         sections/*
    cv/           FileHeader, ExperienceTimeline, Bookshelf/{BookSpine,BookDetail,Shelf}
    contact/      TearOffFlyer, TearTab, Toast, Letter, TopicTag, Envelope
  content/        projects.ts, cv.ts, contact.ts
  styles/         tokens.css, globals.css
  motion/         springs.ts, variants.ts
```

## 7. Build order
1. Vite + TS + Router + Motion, tokens, fonts, global paper background.
2. Paper primitives.
3. Header + Marquee + Hero + Badge (static, then sway, then drag).
4. FolderStack with hover expand.
5. Work grid → case study (+ shared `layoutId` transition).
6. CV (timeline, bookshelf).
7. Contact (flyer, letter, real form endpoint).
8. Responsive pass (phones: folders become a vertical stack, header stacks, flyer tabs stay 6 columns), `prefers-reduced-motion` (turn off sway, tear and stack expansion), image optimisation (AVIF/WebP, lazy), Lighthouse.

## 8. Rules
- Animate only `transform` and `opacity`.
- Respect `prefers-reduced-motion`.
- Real `<button>` / `<a>` elements; icon-only buttons get `aria-label`; text contrast ≥ 4.5:1.
- Keep the paper look consistent: every paper object has a slight rotation and a soft warm shadow; nothing floats without something holding it (tape, pin, clip, shelf, lanyard).
