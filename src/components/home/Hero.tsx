import { hero, site } from '../../content/site';
import Badge from './Badge/Badge';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.intro}>{hero.intro}</p>
        <h1 className={styles.title}>
          {hero.titleBefore}
          <br />
          <span className={styles.accent}>{hero.titleAccent}</span> {hero.titleAfter}
        </h1>
        <p className={styles.body}>{hero.body}</p>
        <div className={styles.ctas}>
          <a href="#work" className={`${styles.btn} ${styles.btnSolid}`}>{hero.primaryCta}</a>
          <a href={site.cvPdf} download className={`${styles.btn} ${styles.btnOutline}`}>
            {hero.secondaryCta}
          </a>
        </div>
      </div>
      <Badge />
    </section>
  );
}
