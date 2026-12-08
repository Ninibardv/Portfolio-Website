import { useLayoutEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { rightNow } from '../../../content/home';
import { BELOW_MD, useMediaQuery } from '../../../hooks/useMediaQuery';
import { Picture, Pushpin } from '../../paper';
import s from './RightNow.module.css';

/** The collage is drawn on a fixed 894 × 540 desk (its size at 1440px) and scaled to fit. */
const DESK_W = 894;
const DESK_H = 540;

function useDeskScale(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / DESK_W));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [enabled]);

  return { ref, scale };
}

function Notebook() {
  return (
    <div className={`${s.obj} ${s.notebook}`}>
      <Pushpin className={s.notebookPin} />
      <div className={s.ruled}>
        <span className={s.accent}>learning —</span>
        <ul className={s.list}>
          {rightNow.learning.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div aria-hidden="true" className={s.spiral} />
      <div className={s.grid}>
        <span>
          <span className={s.accent}>building —</span>
          <br />
          {rightNow.building}
        </span>
        <svg
          viewBox="0 0 160 110"
          width="80%"
          aria-hidden="true"
          fill="none"
          stroke="var(--ink-soft)"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M8 8 C 60 5, 110 9, 152 7 C 154 40, 151 75, 153 102 C 100 104, 50 100, 7 103 C 5 70, 9 40, 8 8 Z" />
          <path d="M22 26 C 60 24, 90 27, 120 25" />
          <path d="M22 44 c 20 -2 40 2 60 0" />
          <path d="M22 70 C 50 68, 80 71, 110 69 C 111 78, 110 84, 111 90 C 80 92, 50 89, 21 91 Z" />
        </svg>
      </div>
    </div>
  );
}

function Reading() {
  const { reading } = rightNow;
  return (
    <figure className={`${s.obj} ${s.polaroid}`}>
      <span aria-hidden="true" className={s.polaroidTape} />
      <Picture src={reading.image} alt={reading.alt} width={230} height={134} className={s.polaroidImg} />
      <figcaption className={s.polaroidCaption}>reading: {reading.title}</figcaption>
    </figure>
  );
}

function Record() {
  const { song, artist, side } = rightNow.playing;
  const label = `NOW PLAYING · ${song.toUpperCase()} · ${artist.toUpperCase()} ·`;
  return (
    <div className={`${s.obj} ${s.record}`}>
      <div className={s.sleeve}>
        <span aria-hidden="true" className={s.sleeveTape} />
        <span className={s.nowPlaying}>NOW PLAYING</span>
        <span className={s.song}>
          {song}
          <br />
          <em>{artist}</em>
        </span>
        <span className={s.side}>{side}</span>
      </div>
      <div className={s.vinyl} aria-hidden="true">
        <div className={s.label}>
          <svg viewBox="0 0 92 92" width="92" height="92" className={s.labelText}>
            <defs>
              <path id="vinyl-label-path" d="M46 46 m -32 0 a 32 32 0 1 1 64 0 a 32 32 0 1 1 -64 0" />
            </defs>
            <text fontFamily="Space Mono, monospace" fontSize="7.5" letterSpacing="1.6" fill="var(--pink)">
              <textPath href="#vinyl-label-path">{label}</textPath>
            </text>
          </svg>
          <div className={s.hole} />
        </div>
      </div>
    </div>
  );
}

/** Home: what's on my desk right now — notebook, book, record, sticky note. */
export default function RightNow() {
  const compact = useMediaQuery(BELOW_MD);
  const { ref, scale } = useDeskScale(!compact);
  const collage = useRef<HTMLDivElement>(null);
  const inView = useInView(collage, { amount: 0.4 });

  return (
    <section className={s.section} aria-labelledby="right-now">
      <div className={s.intro}>
        <span className={s.kicker}>{rightNow.kicker}</span>
        <h2 id="right-now" className={s.title}>
          {rightNow.title}&nbsp;<em>{rightNow.titleAccent}</em>
        </h2>
        <p className={s.text}>{rightNow.text}</p>
        <div className={s.stamp}>{rightNow.updated}</div>
      </div>

      <div
        ref={ref}
        className={s.deskWrap}
        style={compact ? undefined : { height: DESK_H * scale }}
      >
        <div
          ref={collage}
          className={s.desk}
          data-in-view={inView || undefined}
          style={compact ? undefined : { transform: `scale(${scale})` }}
        >
          <Notebook />
          <div className={s.row}>
            <Reading />
            <Record />
          </div>
          <div className={`${s.obj} ${s.sticky}`}>
            <span aria-hidden="true" className={s.stickyTape} />
            {rightNow.openTo}
          </div>
        </div>
      </div>
    </section>
  );
}
