import type { CSSProperties } from 'react';
import { motion } from 'motion/react';
import type { Skill, SpineLook } from '../../../content/cv';
import s from './Bookshelf.module.css';

const ease = [0.2, 0.8, 0.2, 1] as const;

/** One book lying on the shelf: number band, title, two tags, optional end cap. */
export default function BookSpine({
  skill,
  selected,
  onPick,
  pull = 36,
}: {
  skill: Skill & { look: SpineLook };
  selected: boolean;
  onPick: () => void;
  /** How far the picked book slides off the shelf. */
  pull?: number;
}) {
  const { look } = skill;
  const isPaper = look.bg === 'var(--paper-light)';

  return (
    <motion.button
      type="button"
      className={`${s.spine} ${selected ? s.selected : ''}`}
      style={{ '--w': look.width, '--ml': look.offset, background: look.bg } as CSSProperties}
      aria-pressed={selected}
      aria-controls="skill-detail"
      onClick={onPick}
      initial={false}
      animate={{ x: selected ? -pull : 0 }}
      whileHover={selected ? undefined : { x: -pull * 0.4 }}
      whileFocus={selected ? undefined : { x: -pull * 0.4 }}
      transition={{ duration: 0.45, ease }}
    >
      <span className={s.band} style={{ background: isPaper ? 'var(--pink)' : 'var(--paper-light)' }}>
        <span className={s.num}>{skill.n}</span>
      </span>
      <span className={s.title}>{skill.title}</span>
      <span className={s.tags} aria-hidden="true">
        <span>{skill.tags[0]}</span>
        {skill.tags[1] && <span>{skill.tags[1]}</span>}
      </span>
      <span aria-hidden="true" style={{ width: look.capWidth, background: look.capColor ?? 'transparent', flex: 'none' }} />
    </motion.button>
  );
}
