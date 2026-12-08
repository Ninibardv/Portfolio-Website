import { Link } from 'react-router';
import { cvCta, education, languages, recognition } from '../../content/cv';
import { site } from '../../content/site';
import PageMeta from '../../components/layout/PageMeta';
import PageShell from '../../components/layout/PageShell';
import FileHeader from '../../components/cv/FileHeader';
import ExperienceTimeline from '../../components/cv/ExperienceTimeline';
import Bookshelf from '../../components/cv/Bookshelf/Shelf';
import s from '../../components/cv/cv.module.css';

export default function CV() {
  return (
    <PageShell bottom={100}>
      <PageMeta title="CV" description="Experience, skills and education — product design, frontend and iOS." />
      <FileHeader />
      <ExperienceTimeline />
      <Bookshelf />

      <section className={s.extras} aria-label="Education, languages and recognition">
        <div className={`${s.card} ${s.education}`}>
          <span className={s.lbl}>03 — Education</span>
          <div className={s.pair}>
            <h3 className={s.degree}>{education.degree}</h3>
            <span className={s.school}>{education.school}</span>
          </div>
          <div className={`${s.pair} ${s.courses}`}>
            <h3 className={s.coursesTitle}>Courses &amp; certificates</h3>
            <span className={s.coursesList}>
              {education.courses.map((c, i) => (
                <span key={c + i}>
                  {c}
                  <br />
                </span>
              ))}
            </span>
          </div>
        </div>

        <div className={`${s.card} ${s.languages}`}>
          <span className={s.lbl}>04 — Languages</span>
          <dl className={s.langRows}>
            {languages.rows.map(([lang, level]) => (
              <div key={lang}>
                <dt>{lang}</dt>
                <dd>{level}</dd>
              </div>
            ))}
          </dl>
          <span className={s.learning}>{languages.learning}</span>
        </div>

        <div className={`${s.card} ${s.recognition}`}>
          <span className={s.lbl}>05 — Recognition &amp; side projects</span>
          <ul className={s.recognitionList}>
            {recognition.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className={s.cta}>
        <h2 className={s.ctaTitle}>{cvCta}</h2>
        <div className={s.ctas} style={{ marginTop: 0 }}>
          <a href={site.cvPdf} download className={`${s.btn} ${s.btnOutline}`}>Download PDF</a>
          <Link to="/contact" className={`${s.btn} ${s.btnInk}`}>Let's talk →</Link>
        </div>
      </div>
    </PageShell>
  );
}
