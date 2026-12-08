import { Link } from 'react-router';
import { motion } from 'motion/react';
import { jobs } from '../../content/cv';
import { easeOut } from '../../motion/springs';
import s from './cv.module.css';

/** Dashed vertical line; each job is a paper card with a coloured date tab. */
export default function ExperienceTimeline() {
  return (
    <section className={s.experience}>
      <div className={s.sectionHead}>
        <div className={s.stack14}>
          <span className={s.lbl}>01 — Experience</span>
          <h2 className={s.h2}>
            Where I've <em>worked</em>
          </h2>
        </div>
        <span className={s.lbl}>Newest first</span>
      </div>

      <ol className={s.timeline}>
        {jobs.map((j) => (
          <motion.li
            key={j.dates + j.role}
            className={s.job}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            <span aria-hidden="true" className={s.dot} style={{ background: j.color }} />
            <div className={s.tabRow}>
              <div className={s.jobTab} style={{ background: j.color }}>{j.dates}</div>
            </div>
            <div className={s.jobCard}>
              <div className={s.jobWho}>
                <h3 className={s.jobRole}>{j.role}</h3>
                <span className={s.jobCo}>{j.company}</span>
                <span className={s.jobType}>{j.type}</span>
              </div>
              <div className={s.jobWhat}>
                <span className={s.lbl}>What I did</span>
                <ul className={s.did}>
                  {j.did.map((d) => (
                    <li key={d}>
                      <span aria-hidden="true">→</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className={s.tagRow}>
                  {j.tags.map((t) => (
                    <span key={t} className={s.tag}>{t}</span>
                  ))}
                  {j.projectSlug && (
                    <Link to={`/work/${j.projectSlug}`} className={s.related}>See related project →</Link>
                  )}
                </div>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
