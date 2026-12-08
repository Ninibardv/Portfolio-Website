import { site } from '../../content/site';
import styles from './Marquee.module.css';

/** Pink band looping the name + roles. Sits above the badge so the lanyard comes out from behind it. */
export default function Marquee({ text = site.marquee }: { text?: string }) {
  return (
    <div className={styles.band}>
      <p className="visually-hidden">{text}</p>
      <div className={styles.track} aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>{text}</span>
        ))}
      </div>
    </div>
  );
}
