import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { PHONE, useMediaQuery } from '../../../hooks/useMediaQuery';
import { shelf } from '../../../content/cv';
import type { ShelfItem, Skill, SpineLook } from '../../../content/cv';
import BookSpine from './BookSpine';
import BookDetail from './BookDetail';
import s from './Bookshelf.module.css';

type Book = Skill & { look: SpineLook };
const isBook = (i: ShelfItem): i is Book => !('spacer' in i);
const books = shelf.filter(isBook);

/** Blue "02 — SKILLS" folder: notebook card on the left, the shelf of skills on the right. */
export default function Bookshelf() {
  const [sel, setSel] = useState(books[0].n);
  const current = books.find((b) => b.n === sel) ?? books[0];
  const phone = useMediaQuery(PHONE);
  const reduce = useReducedMotion();

  const pick = (n: number) => {
    setSel(n);
    // On phones the card sits above the shelf, out of view: bring it up.
    if (phone) {
      document.getElementById('skill-detail')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }
  };

  return (
    <>
      <div className={s.tabRow}>
        <div className={s.tab}>02 — SKILLS</div>
      </div>
      <section className={s.panel} aria-labelledby="skills-title">
        <div className={s.left}>
          <div className={s.intro}>
            <span className={s.lbl}>Bookshelf</span>
            <h2 id="skills-title" className={s.heading}>
              <em>My skill</em>
              <br />
              <span>shelf.</span>
            </h2>
            <p className={s.hint}>Pull a book off the shelf to read what's inside.</p>
          </div>
          <BookDetail skill={current} />
        </div>

        <div className={s.shelfCol}>
          <div aria-hidden="true" className={`${s.lean} ${s.leanPink}`} />
          <div aria-hidden="true" className={`${s.lean} ${s.leanBeige}`} />
          <div className={s.books} role="group" aria-label="Skills">
            {shelf.map((item, i) =>
              isBook(item) ? (
                <BookSpine key={item.n} skill={item} selected={item.n === sel} onPick={() => pick(item.n)} />
              ) : (
                <div
                  key={`sheet-${i}`}
                  aria-hidden="true"
                  className={s.sheet}
                  style={{
                    width: item.width,
                    marginLeft: item.offset,
                    backgroundImage: `linear-gradient(90deg, transparent 0 ${item.bandAt}, var(--pink) ${item.bandAt})`,
                  }}
                />
              ),
            )}
          </div>
          <div aria-hidden="true" className={s.plank} />
        </div>
      </section>
    </>
  );
}
