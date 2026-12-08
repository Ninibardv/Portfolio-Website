import { useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'motion/react';
import type { PanInfo } from 'motion/react';
import { badge, site } from '../../../content/site';
import { Pushpin, StarSticker } from '../../paper';
import Lanyard from './Lanyard';
import Hook from './Hook';
import Sleeve from './Sleeve';
import IdCard from './IdCard';
import styles from './Badge.module.css';

// Loose spring so a released card overshoots and wobbles back to rest.
const swing = { stiffness: 120, damping: 9, mass: 0.9 };
const MAX_ANGLE = 28;
const MAX_STRETCH = 26;

/**
 * Lanyard badge. Idles with a slow CSS sway from the strap's top; visitors can
 * grab the card and pull it — the whole assembly pivots from the strap and
 * springs back on release.
 */
export default function Badge() {
  const reduce = useReducedMotion();
  const assembly = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState(false);
  const rotate = useSpring(0, swing);
  const y = useSpring(0, swing);

  const onPan = (_: PointerEvent, info: PanInfo) => {
    // Pivot sits at the top of the strap, so the lever is the assembly height.
    const hidden = assembly.current
      ? parseFloat(getComputedStyle(assembly.current).getPropertyValue('--strap-hidden')) || 0
      : 0;
    const lever = (assembly.current?.offsetHeight ?? 600) - hidden;
    const angle = (-Math.atan2(info.offset.x, lever) * 180) / Math.PI;
    rotate.set(Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle)));
    y.set(Math.max(-8, Math.min(MAX_STRETCH, info.offset.y * 0.18)));
  };

  const release = () => {
    setHeld(false);
    rotate.set(0);
    y.set(0);
  };

  return (
    <div className={styles.stage}>
      <StarSticker size={120} color="var(--lilac)" className={styles.starBig} />
      <StarSticker size={54} className={styles.starSmall} />

      <div className={`${styles.sway} ${held ? styles.paused : ''}`}>
        <motion.div ref={assembly} className={styles.assembly} style={{ rotate, y }}>
          {/* Only shown when the hero stacks and the strap can't reach the marquee. */}
          <Pushpin className={styles.pin} />
          <Lanyard text={badge.strap} />
          <Hook />
          <motion.div
            className={styles.grab}
            role="img"
            aria-label={`ID badge — ${site.name}, ${badge.title.toLowerCase()} ${badge.accent}`}
            onPanStart={reduce ? undefined : () => setHeld(true)}
            onPan={reduce ? undefined : onPan}
            onPanEnd={reduce ? undefined : release}
            whileTap={reduce ? undefined : { scale: 0.99 }}
          >
            <Sleeve>
              <IdCard />
            </Sleeve>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
