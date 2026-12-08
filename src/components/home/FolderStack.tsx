import { useState } from 'react';
import type { FocusEvent, ReactNode } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { about, folders, stackIntro } from '../../content/home';
import { site } from '../../content/site';
import { easeOut, folderSpring } from '../../motion/springs';
import { BELOW_MD, BELOW_SM, TOUCH, useMediaQuery } from '../../hooks/useMediaQuery';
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

/**
 * Four overlapping folders. Hovering (or focusing) one lifts it and pushes
 * every folder after it down so its contents show.
 *
 * Touch screens and windows under 900px work as an accordion instead
 * (HANDOFF §9): tap a folder to open it, tap it again to go in. The first
 * folder starts open so people see what's inside.
 */
export default function FolderStack() {
  const tapMode = useMediaQuery(`${TOUCH}, ${BELOW_MD}`);
  const small = useMediaQuery(BELOW_SM);
  const [hovered, setHovered] = useState<number | null>(null);
  const [opened, setOpened] = useState<number | null>(0);
  const active = tapMode ? opened : hovered;

  // Phones: shorter bodies, so a shorter push; motion distances ~40% smaller.
  const offset: Record<FolderState, number> = { rest: 0, open: small ? -6 : -10, pushed: small ? 130 : 160 };
  const lift = small ? 22 : 36;

  const tapToOpen = (i: number) => (e: React.MouseEvent) => {
    if (!tapMode || opened === i) return;
    e.preventDefault();
    setOpened(i);
  };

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
        onMouseEnter={tapMode ? undefined : () => setHovered(i)}
        onFocus={tapMode ? undefined : () => setHovered(i)}
      >
        {/* Under reduced motion MotionConfig makes this jump instead of spring. */}
        <motion.div initial={false} animate={{ y: offset[state] }} transition={folderSpring}>
          {child(state)}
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
        {folders.map((f, i) =>
          slot(i, (state) => <Folder folder={f} state={state} lift={lift} onClick={tapToOpen(i)} />),
        )}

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
