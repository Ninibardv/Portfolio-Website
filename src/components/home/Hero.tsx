import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { hero, site } from '../../content/site';
import Badge from './Badge/Badge';
import styles from './Hero.module.css';

/**
 * Scroll-out: each line lifts at its own rate (the top one fastest) and fades,
 * so the copy peels apart as the folders slide up. Lines only ever move up and
 * apart, so they never cover each other or the badge below on phones.
 */
function usePeel(progress: MotionValue<number>, distance: number, reduce: boolean | null) {
  const y = useTransform(progress, [0, 1], [0, -distance]);
  const opacity = useTransform(progress, [0.15, 0.75], [1, 0]);
  return reduce ? undefined : { y, opacity };
}

export default function Hero() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });

  const intro = usePeel(scrollYProgress, 160, reduce);
  const title = usePeel(scrollYProgress, 120, reduce);
  const body = usePeel(scrollYProgress, 80, reduce);
  const ctas = usePeel(scrollYProgress, 40, reduce);

  return (
    <section ref={section} className={styles.hero}>
      <div className={styles.copy}>
        <motion.p className={styles.intro} style={intro}>{hero.intro}</motion.p>
        <motion.h1 className={styles.title} style={title}>
          {hero.titleBefore}
          <br />
          <span className={styles.accent}>{hero.titleAccent}</span> {hero.titleAfter}
        </motion.h1>
        <motion.p className={styles.body} style={body}>{hero.body}</motion.p>
        <motion.div className={styles.ctas} style={ctas}>
          <a href="#work" className={`${styles.btn} ${styles.btnSolid}`}>{hero.primaryCta}</a>
          <a href={site.cvPdf} download className={`${styles.btn} ${styles.btnOutline}`}>
            {hero.secondaryCta}
          </a>
        </motion.div>
      </div>
      <Badge />
    </section>
  );
}
