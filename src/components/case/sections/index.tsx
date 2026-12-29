// Case study sections, in page order (HANDOFF.md §4 "Case study").
import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';
import type { Project } from '../../../content/projects';
import { Picture, Placeholder } from '../../paper';
import { BELOW_SM, useMediaQuery } from '../../../hooks/useMediaQuery';
import s from '../case.module.css';

const n2 = (i: number) => String(i + 1).padStart(2, '0');

/** `n` is the section's running number ("01"); empty sections are skipped and the rest renumber. */
type SectionProps = { p: Project; n: string };

/** Image if there is one, striped placeholder otherwise. */
function Shot({ src, alt, label }: { src: string; alt: string; label?: string }) {
  return src ? (
    <Picture src={src} alt={alt} />
  ) : (
    <Placeholder width="100%" height="100%" label={label} />
  );
}

/** Heading with one italic phrase. `after` is appended as-is (include its leading space/comma). */
function H2({ before, accent, after = '' }: { before: string; accent: string; after?: string }) {
  return (
    <h2 className={s.h2}>
      {before} <em>{accent}</em>
      {after}
    </h2>
  );
}

export function TitleMeta({ p }: { p: Project }) {
  const rows: [string, ReactNode, boolean?][] = [
    ['Role', p.role],
    ['Timeline', p.timeline],
    ['Platform', p.platform],
    ['Team', p.team],
    ['Tools', p.tools.join(' · '), true],
  ];
  return (
    <div className={s.top}>
      <div className={s.titleCol}>
        <h1 className={s.title}>{p.title}</h1>
        <p className={s.summary}>{p.summary}</p>
        {p.links && p.links.length > 0 && (
          <ul className={s.links}>
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer" className={s.linkPill}>
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <dl className={s.meta}>
        {rows.map(([k, v, wide]) => (
          <div key={k} className={wide ? s.metaWide : undefined}>
            <dt className={s.lbl}>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function HeroShot({ p }: { p: Project }) {
  return (
    <div className={s.hero}>
      <div className={s.heroImg}>
        <Shot src={p.cover} alt={`${p.title} - final UI`} label="[ screenshots coming soon ]" />
      </div>
      <div aria-hidden="true" className={s.heroTape} />
      <p className={s.heroNote}>{p.problemOneLiner}</p>
    </div>
  );
}

export function Overview({ p, n }: SectionProps) {
  return (
    <section className={s.overview}>
      <div className={`${s.overviewText} ${s.stack16}`}>
        <span className={s.lbl}>{n} - Overview</span>
        <H2 before="The" accent="context" />
        <p className={s.body}>{p.overview}</p>
      </div>
      <ul className={s.owned} aria-label="What I owned">
        <li className={s.lbl} aria-hidden="true">What I owned</li>
        {p.owned.map((r) => (
          <li key={r} className={s.ownedItem}>
            <span aria-hidden="true" className={s.check}>✓</span>
            {r}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProblemGoals({ p, n }: SectionProps) {
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>{n} - Problem &amp; goals</span>
      <H2 before="What we set out" accent="to fix" />
      <p className={s.body} style={{ maxWidth: 760 }}>{p.problem}</p>
      <div className={s.goals}>
        {p.goals.map((g, i) => (
          <div key={g + i} className={s.goal}>
            <span className={s.goalN}>GOAL {n2(i)}</span>
            <span className={s.goalT}>{g}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const insightTilt = [-1.5, 1, -0.5];

export function Research({ p, n }: SectionProps) {
  if (!p.research) return null;
  const { methods, insights } = p.research;
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>{n} - Research</span>
      <div className={s.researchHead}>
        <H2 before="What I" accent="learned" after=" from users" />
        <ul className={s.chips}>
          {methods.map((m) => (
            <li key={m} className={s.chip}>{m}</li>
          ))}
        </ul>
      </div>
      <div className={s.insights}>
        {insights.map((t, i) => (
          <div key={t + i} className={s.insight} style={{ transform: `rotate(${insightTilt[i % 3]}deg)` }}>
            <span className={s.lbl}>Insight {n2(i)}</span>
            <span className={s.insightT}>{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const stepTilt = [-3, 2, -1.5, 2.5];

export function Process({ p, n }: SectionProps) {
  // Phones: max ±2deg so the captions stay readable (HANDOFF §9).
  const tilt = useMediaQuery(BELOW_SM) ? 0.6 : 1;
  if (!p.process?.length) return null;
  return (
    <section className={s.stack28} style={{ gap: 32 }}>
      <span className={s.lbl}>{n} - Process</span>
      <H2 before="How it" accent="came together" />
      <div className={s.steps}>
        {p.process.map((step, i) => (
          <motion.figure
            key={step.title}
            className={s.step}
            initial={false}
            animate={{ rotate: stepTilt[i % 4] * tilt, scale: 1 }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className={s.stepImg}>
              <Shot src={step.image} alt={step.title} />
            </div>
            <figcaption>
              <span className={s.lbl}>Step {n2(i)}</span>
              <span className={s.stepT}>{step.title}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}

export function Solution({ p, n }: SectionProps) {
  if (!p.screens?.length) return null;
  return (
    <section className={s.screens}>
      <div className={s.stack16}>
        <span className={s.lbl}>{n} - Solution</span>
        <H2 before="Key screens & the" accent="why" after=" behind them" />
      </div>
      {p.screens.map((k, i) => (
        <div
          key={k.title + i}
          className={`${s.screen} ${i % 2 ? s.screenFlip : ''} ${k.frame === 'browser' ? s.screenWide : ''}`}
        >
          {k.frame === 'browser' ? (
            <div className={s.browser}>
              <div aria-hidden="true" className={s.browserBar}>
                <span /><span /><span />
              </div>
              <div className={s.browserScreen}>
                <Shot src={k.image} alt={k.title} />
              </div>
            </div>
          ) : (
            <div className={s.phone}>
              <div className={s.phoneScreen}>
                <Shot src={k.image} alt={k.title} />
              </div>
            </div>
          )}
          <div className={s.screenText}>
            <span aria-hidden="true" className={s.screenN}>{n2(i)}</span>
            <h3 className={s.screenTitle}>{k.title}</h3>
            <p className={s.body}>{k.why}</p>
            {k.beforeAfter && <div className={s.beforeAfter}>↳ {k.beforeAfter}</div>}
          </div>
        </div>
      ))}
    </section>
  );
}

export function Gallery({ p, n }: SectionProps) {
  if (!p.gallery?.length) return null;
  const wide = p.gallery.filter((g) => g.frame !== 'phone');
  const phones = p.gallery.filter((g) => g.frame === 'phone');
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>{n} - Gallery</span>
      <H2 before="A closer" accent="look" />
      {wide.length > 0 && (
        <div className={s.gallery}>
          {wide.map((g) => (
            <figure key={g.image} className={s.galleryItem}>
              <div className={s.browser}>
                <div aria-hidden="true" className={s.browserBar}>
                  <span /><span /><span />
                </div>
                <div className={s.browserScreen}>
                  <Shot src={g.image} alt={g.caption} />
                </div>
              </div>
              <figcaption className={s.lbl}>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      {phones.length > 0 && (
        <div className={s.galleryPhones}>
          {phones.map((g) => (
            <figure key={g.image} className={s.galleryItem}>
              <div className={`${s.phone} ${s.phoneSmall}`}>
                <div className={s.phoneScreen}>
                  <Shot src={g.image} alt={g.caption} />
                </div>
              </div>
              <figcaption className={s.lbl}>{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

const decisionTilt = [-1, 0.8, -0.4, 1.2];

export function Decisions({ p, n }: SectionProps) {
  if (!p.decisions?.length) return null;
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>{n} - Under the hood</span>
      <H2 before="The" accent="hard parts" />
      <div
        className={s.decisions}
        style={{ '--cols': p.decisions.length === 4 ? 2 : Math.min(p.decisions.length, 3) } as CSSProperties}
      >
        {p.decisions.map((d, i) => (
          <div key={d.title} className={s.decision} style={{ rotate: `${decisionTilt[i % 4]}deg` }}>
            <span className={s.lbl}>{n2(i)}</span>
            <h3 className={s.decisionT}>{d.title}</h3>
            <p className={s.decisionBody}>{d.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DesignSystem({ p, n }: SectionProps) {
  if (!p.designSystem) return null;
  return (
    <section className={s.system}>
      <div className={`${s.systemText} ${s.stack16}`}>
        <span className={s.lbl}>{n} - Design system</span>
        <H2 before="Small" accent="system" after=", big consistency" />
        <p className={s.body}>{p.designSystem.intro}</p>
      </div>
      <div className={s.systemCard}>
        <div className={s.swatches}>
          {p.designSystem.swatches.map((c) => (
            <div key={c} className={s.swatch}>
              <div className={s.swatchChip} style={{ background: c }} />
              <span>{c}</span>
            </div>
          ))}
        </div>
        <div className={s.typeRow}>
          <span aria-hidden="true" className={s.typeAa}>Aa</span>
          <span className={s.typeSpec}>{p.designSystem.type}</span>
        </div>
      </div>
    </section>
  );
}

export function Results({ p, n }: SectionProps) {
  if (!p.results?.length) return null;
  const [before, accent] = p.resultsTitle ?? ['What', 'changed'];
  return (
    <section className={s.stack28}>
      <span className={s.lbl}>{n} - Results</span>
      <H2 before={before} accent={accent} />
      <div className={s.results}>
        {p.results.map((m, i) => (
          <div key={m.label + i} className={s.result}>
            <span className={s.resultV}>{m.value}</span>
            <span className={s.resultT}>{m.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Reflection({ p, n }: SectionProps) {
  if (!p.reflection) return null;
  return (
    <section className={s.reflection}>
      <div className={s.reflectionHead}>
        <span className={s.lbl}>{n} - Reflection</span>
        <H2 before="What I'd do" accent="differently" />
      </div>
      <p className={s.reflectionNote}>{p.reflection}</p>
    </section>
  );
}
