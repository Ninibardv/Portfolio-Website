import { Link } from 'react-router';
import { cvHeader } from '../../content/cv';
import { site } from '../../content/site';
import { Picture, Placeholder } from '../paper';
import s from './cv.module.css';

/** Dark "personnel file" folder: name, role, summary, photo + OPEN TO WORK stamp. */
export default function FileHeader() {
  return (
    <>
      <div className={s.tabRow} style={{ marginTop: 48 }}>
        <div className={`${s.tab} ${s.tabDark}`}>{cvHeader.tab}</div>
      </div>
      <div className={s.file}>
        <div className={s.fileText}>
          <span className={s.lbl} style={{ color: '#C9C1B4' }}>{cvHeader.kicker}</span>
          <h1 className={s.name}>
            {cvHeader.nameLines[0]}
            <br />
            {cvHeader.nameLines[1]}
          </h1>
          <p className={s.role}>
            {cvHeader.roleBefore} <em>{cvHeader.roleAmp}</em> {cvHeader.roleAfter}
          </p>
          <p className={s.summary}>{cvHeader.summary}</p>
          <div className={s.ctas}>
            <a href={site.cvPdf} download className={`${s.btn} ${s.btnPink}`}>Download CV (PDF)</a>
            <Link to="/contact" className={`${s.btn} ${s.btnGhost}`}>Get in touch</Link>
          </div>
        </div>
        <div className={s.photoCol}>
          <figure className={s.photo}>
            {cvHeader.photo ? (
              <Picture src={cvHeader.photo} alt={site.name} width={220} height={260} eager />
            ) : (
              <Placeholder width={220} height={260} label="[ your photo ]" className={s.photoPh} />
            )}
          </figure>
          <div className={s.stamp} aria-label="Open to work, 2026">
            {cvHeader.stamp.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
