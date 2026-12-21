import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { postage } from '../../content/contact';
import { placeOnDesk, revealStagger, stampIn } from '../../motion/reveal';
import { STAR } from '../paper/star';
import s from './contact.module.css';

const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: postage.timeZone });

/** Current time in Tbilisi, ticking over on the minute. */
function useLocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));
  useEffect(() => {
    let timer: number;
    const tick = () => {
      setTime(clock.format(new Date()));
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000));
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);
  return time;
}

// Stamp sheet: 169 × 208, one perforation every 13px.
const W = 169;
const H = 208;
const STEP = 13;
const holes = [
  ...Array.from({ length: W / STEP + 1 }, (_, i) => [[i * STEP, 0], [i * STEP, H]]).flat(),
  ...Array.from({ length: H / STEP - 1 }, (_, i) => [[0, (i + 1) * STEP], [W, (i + 1) * STEP]]).flat(),
];

/** Postage stamp with a postmark over its edge; the postmark shows Nini's local time. */
export default function Postage() {
  const time = useLocalTime();

  return (
    <motion.div className={s.postage} variants={revealStagger(0.35, 0.3)}>
      <p className="visually-hidden">{postage.spoken}</p>

      <motion.svg
        className={s.postageStamp}
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden="true"
        variants={placeOnDesk}
        custom={1}
      >
        <mask id="perforation">
          <rect width={W} height={H} fill="#fff" />
          {holes.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#000" />
          ))}
        </mask>
        <rect width={W} height={H} fill="var(--paper-light)" mask="url(#perforation)" />
        <rect x="14" y="14" width="141" height="180" fill="var(--pink)" />

        <text x="24" y="33" className={s.postageMono}>{postage.country}</text>
        <path d={STAR} transform="translate(131 21) scale(.6)" fill="var(--ink)" />

        {/* An open folder with a sheet sticking out. */}
        <path d="M42 66h32l7 9h46v55H42z" fill="var(--ink-2)" />
        <g transform="rotate(-4 84 84)">
          <rect x="52" y="52" width="66" height="60" fill="var(--paper-light)" />
          <path d="M60 64h34M60 72h46" stroke="var(--pink-deep)" strokeWidth="2" />
        </g>
        <path d="M36 86h97l-6 44H42z" fill="var(--blue)" />

        {/* Right-aligned, clear of the postmark. */}
        <text x="146" y="162" className={s.postageTitle}>{postage.lines[0]}</text>
        <text x="146" y="184" className={s.postageTitle}>{postage.lines[1]}</text>
      </motion.svg>

      <motion.svg className={s.postmark} viewBox="0 0 140 140" aria-hidden="true" variants={stampIn}>
        <g fill="none" stroke="currentColor">
          <circle cx="70" cy="70" r="67" strokeWidth="2.5" />
          <circle cx="70" cy="70" r="46" strokeWidth="1.5" />
          <path id="postmark-top" d="M17.5 70a52.5 52.5 0 0 1 105 0" stroke="none" />
          <path id="postmark-bottom" d="M10.5 70a59.5 59.5 0 0 0 119 0" stroke="none" />
        </g>
        <text className={s.postmarkRing}>
          <textPath href="#postmark-top" startOffset="50%">{postage.ringTop}</textPath>
        </text>
        <text className={s.postmarkRing}>
          <textPath href="#postmark-bottom" startOffset="50%">{postage.ringBottom}</textPath>
        </text>
        <text x="70" y="75" className={s.postmarkTime}>{time}</text>
        <text x="70" y="92" className={s.postmarkZone}>{postage.zone}</text>
      </motion.svg>
    </motion.div>
  );
}
