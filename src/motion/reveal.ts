// Text reveal variants shared by section headings (see components/motion/RevealWords).
import type { Variants } from 'motion/react';
import { easeOut } from './springs';

/** Put on the heading (or any motion parent) so its words rise one after another. */
export const revealStagger = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  shown: { transition: { staggerChildren: stagger, delayChildren } },
});

export const revealWord: Variants = {
  hidden: { y: '110%' },
  shown: { y: 0, transition: { duration: 0.85, ease: easeOut } },
};

/** Fades and lifts a block in; use beside RevealWords in the same staggered parent. */
export const revealUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

/** An object set down on a surface: drops from a little above, slightly askew, and settles. */
export const placeOnDesk: Variants = {
  hidden: (i: number = 0) => ({ opacity: 0, y: -46, scale: 1.12, rotate: i % 2 ? 7 : -6 }),
  shown: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 170, damping: 15, opacity: { duration: 0.25 } },
  },
};

/** Rubber stamp pressed down: starts big and faint, thumps into place. */
export const stampIn: Variants = {
  hidden: { opacity: 0, scale: 1.8 },
  shown: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 420, damping: 18, delay: 0.25 } },
};
