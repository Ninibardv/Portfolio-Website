import { useState } from 'react';
import type { FocusEvent, ReactNode } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import type { Variants } from 'motion/react';
import { about, folders, stackIntro } from '../../content/home';
import { site } from '../../content/site';
import { easeOut, folderSpring } from '../../motion/springs';
import { PHONE, useMediaQuery } from '../../hooks/useMediaQuery';
import Folder, { FolderShell } from './Folder';
import type { FolderState } from './Folder';
import styles from './FolderStack.module.css';

const stack: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.12 } },
};

const slideUp: Variants = {
  hidden: { opacity: 0, y: 80 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

function stateFor(i: number, hovered: number | null): FolderState {
  if (hovered === null) return 'rest';
  if (i === hovered) return 'open';
  return i > hovered ? 'pushed' : 'rest';
}

const offset: Record<FolderState, number> = { rest: 0, open: -10, pushed: 160 };

/**
 * Four overlapping folders. Hovering (or focusing) one lifts it and pushes
 * every folder after it down by 160px so its contents show.
 */
export default function FolderStack() {
  const reduce = useReducedMotion();
  const phone = useMediaQuery(PHONE);
  const [hovered, setHovered] = useState<number | null>(null);
  // Phones get a plain vertical stack: nothing to expand, descriptions always shown.
  const active = reduce || phone ? null : hovered;

  const leaveOnBlur = (e: FocusEvent<HTMLElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(null);
  };

  const slot = (i: number, child: (state: FolderState) => ReactNode) => {
    const state = stateFor(i, active);
    return (
      <motion.div
        key={i}
        variants={slideUp}
        className={styles.slot}
        style={{ zIndex: i + 1 }}
        onMouseEnter={() => setHovered(i)}
        onFocus={() => setHovered(i)}
      >
        <motion.div initial={false} animate={{ y: offset[state] }} transition={folderSpring}>
          {/* Description still reveals under reduced motion; only movement is dropped. */}
          {child(phone || (reduce && hovered === i) ? 'open' : state)}
        </motion.div>
      </motion.div>
    );
  };

  return (
    <section id="work" className={styles.section}>
      <div className={styles.intro}>
        <h2 className={styles.heading}>
          {stackIntro.title} <em>{stackIntro.titleAccent}</em>.
        </h2>
        <p className={styles.hint}>
          <span className={styles.hintPointer}>{stackIntro.hint}</span>
          <span className={styles.hintTouch}>{stackIntro.hintTouch}</span>
        </p>
      </div>

      <motion.div
        className={styles.stack}
        variants={stack}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.15 }}
        onMouseLeave={() => setHovered(null)}
        onBlur={leaveOnBlur}
      >
        {folders.map((f, i) => slot(i, (state) => <Folder folder={f} state={state} still={phone} />))}

        {slot(folders.length, () => (
          <div id="about">
            <FolderShell tab={about.tab} tabAt={about.tabAt} dark sheets="right" bodyClassName={styles.aboutBody}>
              <div className={styles.story}>
                <div className={styles.storyTitle}>
                  {about.headline} <em>{about.headlineAccent}</em>
                </div>
                <p className={styles.storyBody}>{about.story}</p>
              </div>
              <div id="cv" className={styles.file}>
                <div className={styles.fileHead}>
                  <span>{about.file.number}</span>
                  <span>{about.file.kind}</span>
                </div>
                <dl className={styles.fileRows}>
                  {about.file.rows.map(([k, v]) => (
                    <div key={k}>
                      <dt>
                        {k}
                        <span aria-hidden="true"> {'.'.repeat(Math.max(2, 18 - k.length))}</span>
                      </dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className={styles.fileCtas}>
                  <Link to="/cv" className={`${styles.fileBtn} ${styles.fileBtnDark}`}>Open full CV →</Link>
                  <a href={site.cvPdf} download className={`${styles.fileBtn} ${styles.fileBtnPink}`}>Download PDF</a>
                </div>
              </div>
            </FolderShell>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
