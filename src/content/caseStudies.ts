// Real projects, written from their GitHub READMEs.
// Facts only: no invented metrics. "Results" here are plain facts about the build.

import type { Project } from './projects';

const github = (repo: string) => ({ label: 'GitHub', href: `https://github.com/Ninibardv/${repo}` });
const img = (path: string) => `/images/projects/${path}`;

export const designMall: Project = {
  slug: 'the-design-mall',
  category: 'frontend',
  kind: 'web',
  number: '01',
  title: 'The Design Mall',
  tagline: 'a whole design and renovation mall, online - built and partly designed by me',
  meta: 'Website · 2026',
  year: 2026,
  note: 'code + a hand in the design',
  colors: ['#C9A28F', '#DDBFB0'],
  thumbs: [img('designmall/home'), img('designmall/m-home')],

  summary: 'The website of a design and renovation mall in Tbilisi: catalog, brands, partners and a design journal, in Georgian and English.',
  role: 'Frontend developer, with UI design input',
  timeline: '2026 - now',
  platform: 'Web, desktop and phone',
  team: 'In-house team',
  tools: ['React', 'Vite', 'Tailwind CSS', 'Figma'],
  cover: img('designmall/home'),
  problemOneLiner: 'the problem in one line: four floors of materials, brands and services, in one website',
  overview:
    'The Design Mall is a four-storey, 11,000 m² design and renovation mall in Tbilisi, for homeowners as well as architects, designers and developers. The website brings the whole mall online: a catalog of materials, furniture and lighting, brand and partner pages, a design journal and a cart - in Georgian and English.',
  owned: [
    'Frontend development & upkeep',
    'Responsive, pixel-accurate UI',
    'UI design input on pages & components',
    'Performance, usability & consistency',
    'Georgian / English interface',
  ],
  problem:
    'Hundreds of products, dozens of brands and two very different audiences. The site had to feel as calm and premium as the building, and still make a 300-product category easy to browse on a phone.',
  goals: [
    'Feel as premium as the mall itself',
    'Easy to browse on a phone',
    'Consistent on every page, in both languages',
  ],
  screens: [
    {
      frame: 'browser',
      title: 'Home',
      image: img('designmall/home'),
      why: 'Three rotating hero scenes set the tone - dark wood, brass and stone, the materials the mall sells - next to a short story of the mall.',
    },
    {
      frame: 'browser',
      title: 'Catalog',
      image: img('designmall/catalog'),
      why: 'Departments open into picture-led categories - ceiling, flooring, wall, doors - with the full list of departments always on the left.',
    },
    {
      frame: 'phone',
      title: 'A category on a phone',
      image: img('designmall/m-lighting'),
      why: 'On a phone the sub-categories become a sideways row of cards above the products, with filters and sorting one tap away.',
    },
    {
      frame: 'browser',
      title: 'Product',
      image: img('designmall/product'),
      why: 'Colours are picked from photo swatches, not a dropdown, and the price follows the choice. Beside them, a zoomable gallery shows the product on its own and in real rooms.',
    },
    {
      frame: 'browser',
      title: 'Partner pages',
      image: img('designmall/partner-rolf'),
      why: 'Each partner brand gets its own page: a short story, its products and a way to request an offer.',
    },
  ],
  gallery: [
    { image: img('designmall/home-slide2'), caption: 'Home - partner brands slide' },
    { image: img('designmall/partners'), caption: 'Partnership for professionals' },
    { image: img('designmall/home-categories'), caption: 'Home - categories' },
    { image: img('designmall/home-partners'), caption: 'Home - partner brands' },
    { image: img('designmall/brands'), caption: 'Brands - all brands' },
    { image: img('designmall/journal-featured'), caption: 'Design Journal - featured articles' },
    { image: img('designmall/cart'), caption: 'Cart - colour variants side by side' },
    { image: img('designmall/partnership-ge'), caption: 'Strategic partnership - Georgian version' },
    { frame: 'phone', image: img('designmall/m-home'), caption: 'Home' },
    { frame: 'phone', image: img('designmall/m-catalog'), caption: 'Catalog' },
    { frame: 'phone', image: img('designmall/m-product'), caption: 'Product' },
    { frame: 'phone', image: img('designmall/m-brands'), caption: 'Brands' },
    { frame: 'phone', image: img('designmall/m-partner'), caption: 'Partner' },
    { frame: 'phone', image: img('designmall/m-journal'), caption: 'Journal' },
  ],
  reflection:
    'The site is still in test mode, behind a password. The next step is the public launch - and a link here.',
};

export const imageStudio: Project = {
  slug: 'image-studio',
  category: 'frontend',
  kind: 'web',
  number: '02',
  title: 'Image Studio',
  tagline: "catalog-ready product photos for The Design Mall's site",
  meta: 'Desktop & web app · 2026',
  year: 2026,
  note: "AI that can't misspell",
  colors: ['#8CC9E8', '#B4DEF2'],
  thumbs: [img('image-studio/app-ai'), img('image-studio/m-app')],

  summary: "An in-house tool that turns product photos into clean, catalog-ready images for The Design Mall's website.",
  role: 'Design + full-stack build',
  timeline: 'Oct - Dec 2026',
  platform: 'Windows · macOS · Web (Georgian UI)',
  team: 'Solo',
  tools: ['React', 'TypeScript', 'Vite', 'FastAPI', 'Python', 'OpenCV', 'Real-ESRGAN', 'PyInstaller'],
  links: [github('image-processor')],
  cover: img('image-studio/before-after'),
  problemOneLiner: 'the problem in one line: catalog photos come in every size, background and sharpness',
  overview:
    "Image Studio is part of The Design Mall's in-house tools: it prepares product photos for the online catalog. A photo comes back centred on a white canvas at the size you pick, sharpened or upscaled 4× with AI, or cut out onto a transparent background, and saved as a light WebP or PNG. It runs as an installed app on Windows and macOS, or in the browser.",
  owned: [
    'Interface design',
    'React + TypeScript frontend',
    'FastAPI image pipeline',
    'AI upscaling & background removal',
    'Installers for Windows & macOS',
  ],
  problem:
    'A catalog needs every product photo to look the same: same canvas, same white, same sharpness. The app had to do that in one step, keep the photos on the computer, and never let AI change what is written on a product.',
  screens: [
    {
      frame: 'browser',
      title: 'One screen, every option',
      image: img('image-studio/app-ai'),
      why: 'The photo on the left, the settings on the right: file name, size, format, background removal and four enhancement levels, from a light correction to 4× AI upscaling.',
    },
    {
      frame: 'phone',
      title: 'On a phone',
      image: img('image-studio/m-app'),
      why: 'In the browser the same tool stacks into one column, so a photo can be prepared on a phone too.',
    },
  ],
  gallery: [
    { image: img('image-studio/app-empty'), caption: 'Start - drop, click or paste a photo' },
    { image: img('image-studio/app-photo'), caption: 'A photo loaded, balanced enhancement' },
  ],
  goals: [
    'One photo in, a catalog-ready file out',
    'Photos never leave the computer',
    'AI never changes the text on a product',
  ],
  decisions: [
    {
      title: "AI that can't misspell",
      text: 'AI upscaling sometimes redraws lettering: "Panasonic" came out "Panaoonio". Image Studio finds the text, reads it back with OCR, and where the letters changed it keeps the original pixels - softer, but right.',
    },
    {
      title: 'Works without a graphics card',
      text: 'Real-ESRGAN needs a GPU. Without one - on most laptops and on Vercel - it falls back to a light 4× model on the processor, then to a basic 2× upscaler, and says which one made the image.',
    },
    {
      title: 'One installer, nothing to set up',
      text: 'The installers carry Python, the image engine and the AI models, so the app runs offline and without an admin password on Windows 10/11 and on Intel and Apple Silicon Macs.',
    },
    {
      title: "Inside Vercel's limits",
      text: 'Vercel accepts uploads up to 4.5 MB, so the web version re-encodes bigger photos in the browser before sending them. The desktop app has no limit.',
    },
  ],
  results: [
    { value: '3', label: 'platforms: Windows, Intel and Apple Silicon Macs' },
    { value: '4×', label: 'AI upscaling, with the text checked by OCR' },
    { value: '3000px', label: 'largest output, on a clean white or transparent canvas' },
  ],
  resultsTitle: ['In', 'numbers'],
  reflection:
    "The installers aren't code-signed yet, so Windows and macOS warn on the first launch. Signing them is the next step, so that a shop can install it without a scary dialog.",
};

export const deskform: Project = {
  slug: 'deskform-checkout',
  category: 'frontend',
  kind: 'web',
  number: '03',
  title: 'Deskform',
  tagline: 'a checkout that survives the last item, a double click and a lost connection',
  meta: 'Full-stack web app · 2026',
  year: 2026,
  note: 'never sells the last item twice',
  colors: ['#8FB3A4', '#A9C6B9'],
  thumbs: [img('checkout/desktop-catalog'), img('checkout/mobile-catalog')],

  summary: 'A small desk-gear shop where the interesting part is everything that can go wrong at checkout.',
  role: 'Design + full-stack build',
  timeline: '2026',
  platform: 'Web, desktop and phone',
  team: 'Solo',
  tools: ['React 19', 'TypeScript', 'NestJS', 'PostgreSQL', 'Prisma', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Docker'],
  links: [github('mini-ecommerce-checkout')],
  cover: img('checkout/desktop-catalog'),
  problemOneLiner: 'the problem in one line: two people, one last item, one click too many',
  overview:
    'Deskform is a small shop: browse products, fill a cart, place an order, cancel it. No accounts and no payments - the focus is on what breaks real checkouts: two customers buying the last item, a price that changes while it sits in the cart, a double click and a lost connection.',
  owned: [
    'UI & responsive layout',
    'React frontend',
    'NestJS API & PostgreSQL schema',
    'Tests & CI',
    'Docker setup',
  ],
  problem:
    'Checkouts rarely break on the happy path. They break at the edges: many people buying at once, a network that drops mid-order, a price that moved. The shop had to stay correct in all of those.',
  goals: [
    'Never sell more than the stock',
    "Never charge a price the customer didn't see",
    'A retry never creates a second order',
  ],
  screens: [
    {
      frame: 'browser',
      title: 'Catalog',
      image: img('checkout/desktop-catalog'),
      why: 'Stock is on every card - "Only 1 left", "Out of stock" - and the quantity picker stops at what is left, counting what is already in the cart.',
    },
    {
      frame: 'phone',
      title: 'Cart',
      image: img('checkout/mobile-cart'),
      why: 'If a price or the stock changed since an item was added, the cart says so before checkout. Totals always come from current prices, calculated in one place.',
    },
    {
      frame: 'browser',
      title: 'Order',
      image: img('checkout/desktop-order'),
      why: 'The confirmation page can cancel the order, which puts the stock back - only once, even if cancel is pressed twice.',
    },
  ],
  decisions: [
    {
      title: 'No overselling',
      text: "Stock drops in one conditional update - only if enough is left - so two people can't buy the same last item. Products are always updated in the same order, which rules out deadlocks.",
    },
    {
      title: 'Prices come from the server',
      text: 'The browser sends only the total the customer saw. The server recalculates it from the database and refuses the order if the two differ.',
    },
    {
      title: 'Safe to retry',
      text: 'Every order carries an idempotency key. After a lost response the browser repeats exactly the same request, and the API returns the order that already exists instead of making a new one.',
    },
    {
      title: 'Orders without accounts',
      text: 'Each order gets a random token, sent only in a header; the database keeps just its hash. A wrong token and a missing order look the same from outside.',
    },
  ],
  results: [
    { value: '4', label: 'edge cases handled: last item, changed price, double click, lost connection' },
    { value: '2', label: 'apps tested on every push: the API and the frontend' },
    { value: '1', label: 'command to run it all: docker compose up' },
  ],
  resultsTitle: ['In', 'numbers'],
  reflection:
    'An order opens only in the browser that placed it, and there is no rate limiting yet, so a script could buy the whole stock. Accounts and rate limits would come next.',
};

export const portfolioSite: Project = {
  slug: 'portfolio',
  category: 'frontend',
  kind: 'web',
  number: '04',
  title: 'My work into folders',
  tagline: 'this site - designed and built by me',
  meta: 'Website · 2026',
  year: 2026,
  note: "you're looking at it",
  colors: ['#F7C9D4', '#F2B3C3'],
  thumbs: [img('portfolio/desktop-home'), img('portfolio/mobile-cv')],

  summary: 'My portfolio as a desk of paper folders - each one opens into a part of my work.',
  role: 'Design + frontend',
  timeline: 'Dec 2026',
  platform: 'Web, phone to desktop',
  team: 'Solo',
  tools: ['Figma', 'React', 'TypeScript', 'Vite', 'Motion', 'Lenis', 'CSS Modules'],
  links: [
    { label: 'Live site', href: 'https://www.ninibardv.com' },
    github('Portfolio-Website'),
  ],
  cover: img('portfolio/desktop-home'),
  problemOneLiner: 'the problem in one line: a portfolio that feels like me, not like a template',
  overview:
    'Everything lives in folders on a desk: one per kind of work, plus a personnel file for the CV. The folders fan out as you scroll and open on hover or tap. Contact is a tear-off flyer and a letter you seal and send.',
  owned: [
    'Concept & visual design',
    'Motion design',
    'React + TypeScript build',
    'Responsive layout down to 320px',
    'Accessibility & reduced motion',
  ],
  problem:
    'A portfolio has to show design and code at the same time. So the site itself is the first case study: every detail designed in Figma and built by hand.',
  goals: [
    'Feel like paper, not like a template',
    'As smooth on a phone as on a desktop',
    'Motion that respects reduced-motion settings',
  ],
  screens: [
    {
      frame: 'browser',
      title: 'The desk',
      image: img('portfolio/desktop-folders'),
      why: 'The folder pile is scrubbed by scroll: it fans out as you scroll down and closes again when you scroll back. Each offset is measured live, so it fits any screen.',
    },
    {
      frame: 'phone',
      title: 'Personnel file',
      image: img('portfolio/mobile-cv'),
      why: 'The CV is a dark folder with a polaroid and an "Open to work" stamp. On a phone the photo moves above the name and every button spans the full width.',
    },
    {
      frame: 'browser',
      title: 'Write me a letter',
      image: img('portfolio/desktop-contact'),
      why: 'The letter goes straight to my inbox through a form service while the envelope seals and flies off. Each tab on the flyer copies or opens one contact.',
    },
  ],
  decisions: [
    {
      title: 'Only transform and opacity',
      text: 'Every animation moves or fades; nothing animates layout. That keeps the folders smooth on phones, and reduced-motion settings turn the movement off.',
    },
    {
      title: 'Nothing hides behind hover',
      text: 'Every hover peek has a tap version. On touch screens one folder is always open, and the vertical tabs spell out their contact when tapped.',
    },
  ],
  reflection:
    "The layout was ready long before the project write-ups. Next time I'd write the content first and design around it.",
};

export const bloomBlossom: Project = {
  slug: 'bloom-blossom',
  category: 'ios',
  kind: 'mobile',
  number: '01',
  title: 'Bloom Blossom',
  tagline: 'pick a bouquet, keep it fresh - or let a daisy decide',
  meta: 'iOS app · 2024',
  year: 2024,
  note: 'has a petal game',
  colors: ['#D9A3E8', '#E8BEF2'],

  summary: 'An iOS app for choosing flowers: a catalog, care tips, a random pick and a petal game.',
  role: 'Design + iOS development',
  timeline: 'July 2024 · final project',
  platform: 'iOS 17.4+',
  team: 'Solo',
  tools: ['Swift', 'SwiftUI', 'UIKit', 'SpriteKit', 'Combine', 'MVVM'],
  links: [github('FlowerBouquetApp')],
  cover: '',
  problemOneLiner: "the problem in one line: buying flowers is easy, choosing them isn't",
  overview:
    'Bloom Blossom was my final project in July 2024, with the interface in Georgian. Browse flowers by colour, height and lifespan, read ten illustrated tips for keeping a bouquet fresh, get a random suggestion, find a flower shop - or pull daisy petals to decide whether to buy now or later.',
  owned: [
    'App concept & UI',
    'SwiftUI + UIKit screens',
    'SpriteKit petal game',
    'SimpleNetworking, my Swift package',
    'MVVM architecture',
  ],
  problem:
    'Choosing a bouquet means knowing which flowers go together and how to keep them alive. The app puts that in one place and makes the choice a little playful.',
  goals: [
    'SwiftUI and UIKit in one app',
    'Networking as a reusable package',
    'A small game that makes choosing fun',
  ],
  decisions: [
    {
      title: 'SwiftUI and UIKit together',
      text: 'The tab bar, home screen and game are SwiftUI; the other screens are UIKit view controllers, bridged with UIViewControllerRepresentable.',
    },
    {
      title: 'Networking in its own package',
      text: 'One generic function loads and decodes any Decodable type. It lives in SimpleNetworking, a small Swift package of mine, and the app reuses it for flowers and shops.',
    },
    {
      title: "A game you can't predict",
      text: "The petal game in SpriteKit draws 18 to 22 petals each time, so the answer isn't known in advance.",
    },
  ],
  reflection:
    "The catalog came from a free mock API that has since gone offline, so those lists are empty today - and the app doesn't say why. Next time: bundle sample data and show an error state.",
};
