import { useState } from 'react';
import { BELOW_MD, BELOW_SM, useMediaQuery } from '../../../hooks/useMediaQuery';
import { scrollToElement } from '../../../app/smoothScroll';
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
  const stacked = useMediaQuery(BELOW_MD);
  const phone = useMediaQuery(BELOW_SM);

  const pick = (n: number) => {
    setSel(n);
    // Stacked layout: the card sits under the shelf — bring it into view if it isn't.
    if (!stacked) return;
    const card = document.getElementById('skill-detail');
    if (!card) return;
    const r = card.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) scrollToElement(card);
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
                <BookSpine
                  key={item.n}
                  skill={item}
                  selected={item.n === sel}
                  onPick={() => pick(item.n)}
                  pull={phone ? 16 : 36}
                />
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
