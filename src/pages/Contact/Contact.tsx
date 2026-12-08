import { Link } from 'react-router';
import { contactHero } from '../../content/contact';
import { site } from '../../content/site';
import PageMeta from '../../components/layout/PageMeta';
import PageShell from '../../components/layout/PageShell';
import TearOffFlyer from '../../components/contact/TearOffFlyer';
import Letter from '../../components/contact/Letter';
import s from '../../components/contact/contact.module.css';

export default function Contact() {
  return (
    <PageShell>
      <PageMeta title="Contact" description="Take a tab or write me a letter — available for work." />
      <section className={s.hero}>
        <div className={s.heroText}>
          <p className={s.intro}>{contactHero.intro}</p>
          <h1 className={s.title}>
            {contactHero.titleBefore}
            <br />
            <em>{contactHero.titleAccent}</em>
          </h1>
        </div>
        <div className={s.heroMeta}>
          <div className={s.stamp}>
            {contactHero.stamp.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
          <div className={s.facts}>
            {contactHero.facts.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
        </div>
      </section>

      <div className={s.columns}>
        <TearOffFlyer />
        <Letter />
      </div>

      <footer className={s.footer}>
        <span>© 2026 {site.name}</span>
        <Link to="/">Back to the folders ↑</Link>
      </footer>
    </PageShell>
  );
}
