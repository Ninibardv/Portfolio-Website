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
        <div className={styles.frontShade} aria-hidden="true">
          <div className={styles.front} />
        </div>
      </motion.div>
    </section>
  );
}
