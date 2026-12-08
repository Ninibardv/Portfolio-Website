import { Link } from 'react-router';
import { motion } from 'motion/react';
import { teaser } from '../../content/home';
import { easeOut } from '../../motion/springs';
import styles from './ContactTeaser.module.css';

/** "and that's a wrap." + pink envelope with a note card sticking out. */
export default function ContactTeaser() {
  return (
    <section id="contact" className={styles.section}>
      <h2 className={styles.title}>
        {teaser.title}
        <br />
        <em>{teaser.titleAccent}</em>
      </h2>

      <motion.div className={styles.envelope} initial="rest" whileHover="lift" animate="rest">
        <div className={styles.back} aria-hidden="true" />
        <motion.div
          className={styles.note}
          variants={{ rest: { y: 0, rotate: -3 }, lift: { y: -14, rotate: -4 } }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          {teaser.note}
          <br />
          <Link to="/contact" className={styles.link}>{teaser.link}</Link>
        </motion.div>
        <div className={styles.front} aria-hidden="true" />
        <svg viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true" className={styles.folds}>
          <path d="M0 0 L200 82.5 L400 0" fill="none" stroke="rgba(255,255,255,.65)" strokeWidth="1.5" />
          <path d="M0 2.5 L200 85 L400 2.5" fill="none" stroke="rgba(120,40,70,.22)" strokeWidth="1.5" />
          <path d="M0 150 L170 70 M400 150 L230 70" fill="none" stroke="rgba(120,40,70,.12)" strokeWidth="1.2" />
        </svg>
      </motion.div>
    </section>
  );
}
