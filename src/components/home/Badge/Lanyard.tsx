import styles from './Badge.module.css';

export default function Lanyard({ text }: { text: string }) {
  return (
    <div className={styles.lanyard} aria-hidden="true">
      <span>{text}</span>
    </div>
  );
}
