import { Link } from 'react-router';
import { alsoFluent, cvCta, education, languages, softSkills } from '../../content/cv';
import { site } from '../../content/site';
import PageMeta from '../../components/layout/PageMeta';
import PageShell from '../../components/layout/PageShell';
import FileHeader from '../../components/cv/FileHeader';
import ExperienceTimeline from '../../components/cv/ExperienceTimeline';
import Bookshelf from '../../components/cv/Bookshelf/Shelf';
import { Tape } from '../../components/paper';
import { STAR } from '../../components/paper/star';
import Reveal from '../../components/motion/Reveal';
import { revealStagger, revealUp } from '../../motion/reveal';
import s from '../../components/cv/cv.module.css';
import { motion } from 'motion/react';

export default function CV() {
  return (
    <PageShell bottom={100}>
      <PageMeta title="CV" description="Experience, skills and education — product design, frontend and iOS." />
      <FileHeader />
      <ExperienceTimeline />
      <Bookshelf />

      <motion.section
        className={s.extras}
        aria-label="Education, languages and soft skills"
        initial="hidden"
        whileInView="shown"
        variants={revealStagger(0.12)}
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className={`${s.card} ${s.education}`} variants={revealUp}>
          <span className={s.lbl}>03 — Education</span>
          <div className={s.pair}>
            <h3 className={s.degree}>{education.degree}</h3>
            <span className={s.school}>{education.school}</span>
            <span className={s.eduYear}>{education.years}</span>
          </div>
          <div className={`${s.pair} ${s.courses}`}>
            <h3 className={s.coursesTitle}>Courses &amp; certificates</h3>
            <ul className={s.coursesList}>
              {education.courses.map((c) => (
                <li key={c.school}>
                  <span className={s.school}>{c.school}</span>
                  <span className={s.eduYear}>{c.year}</span>
                  <span className={s.courseName}>{c.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div className={`${s.card} ${s.languages}`} variants={revealUp}>
          <span className={s.lbl}>04 — Languages</span>
          <dl className={s.langRows}>
            {languages.map(([lang, level]) => (
              <div key={lang}>
                <dt>{lang}</dt>
                <dd>{level}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div className={`${s.card} ${s.fluent}`} variants={revealUp}>
          <Tape className={s.fluentTape} />
          <span className={s.fluentKicker}>{alsoFluent.kicker}</span>
          <span className={s.fluentText}>
            {alsoFluent.text} <em>{alsoFluent.accent}</em>
          </span>
        </motion.div>

        <motion.div className={`${s.card} ${s.softSkills}`} variants={revealUp}>
          <span className={s.lbl}>05 — Soft skills</span>
          <ul className={s.softSkillsList}>
            {softSkills.map((r) => (
              <li key={r}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg>
                {r}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.section>

      <Reveal className={s.cta} amount={0.3}>
        <h2 className={s.ctaTitle}>{cvCta}</h2>
        <div className={s.ctas} style={{ marginTop: 0 }}>
          <a href={site.cvPdf} download className={`${s.btn} ${s.btnOutline}`}>Download PDF</a>
          <Link to="/contact" className={`${s.btn} ${s.btnInk}`}>Let's talk →</Link>
        </div>
      </Reveal>
    </PageShell>
  );
}
