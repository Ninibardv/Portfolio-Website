import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BELOW_SM, useMediaQuery } from '../../hooks/useMediaQuery';
import { contactTabs, flyer } from '../../content/contact';
import type { ContactTab } from '../../content/contact';
import TearTab from './TearTab';
import s from './contact.module.css';

interface ToastState {
  id: number;
  title: string;
  note: string;
}

async function act(tab: ContactTab) {
  if (tab.action === 'copy') {
    try {
      await navigator.clipboard.writeText(tab.href ?? tab.value);
      return true;
    } catch {
      return false;
    }
  }
  window.open(tab.href, '_blank', 'noopener,noreferrer');
  return true;
}

/** Pinned "available for work" flyer with six tear-off contact tabs. */
export default function TearOffFlyer() {
  const [torn, setTorn] = useState<number[]>([]);
  const [tearing, setTearing] = useState<number | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const showToast = (title: string, note: string) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), title, note });
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  };

  const onTear = async (i: number) => {
    const tab = contactTabs[i];
    setTearing(i);
    const ok = await act(tab);
    if (ok) showToast(tab.toast[0], tab.toast[1]);
    else showToast("Couldn't copy", tab.value);
  };

  const phone = useMediaQuery(BELOW_SM);
  const toastSlot = (
    <div role="status" aria-live="polite" className={s.toastSlot}>
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className={s.toast}
            initial={{ opacity: 0, y: 16, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36 }}
          >
            <span className={s.toastTitle}>{toast.title.toUpperCase()}</span>
            <span className={s.toastNote}>{toast.note}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className={s.column}>
      <div className={s.colHead}>
        <span className={s.lbl}>Quick way</span>
        <span className={s.handNote}>take a tab ↓</span>
      </div>

      <div className={s.flyer}>
        <span aria-hidden="true" className={s.pin} />
        <div className={s.flyerSheet}>
          <span className={s.flyerLabel}>{flyer.label}</span>
          <span className={s.flyerTitle}>
            {flyer.titleBefore} <em>{flyer.titleAmp}</em>
            <br />
            {flyer.titleAfter}
          </span>
          <span className={s.flyerBody}>{flyer.body}</span>
        </div>

        <div className={s.tabs}>
          {contactTabs.map((tab, i) =>
            torn.includes(i) ? (
              <div key={tab.kind} aria-hidden="true" className={s.stub} />
            ) : (
              <TearTab
                key={tab.kind}
                tab={tab}
                disabled={tearing !== null}
                onTear={() => onTear(i)}
                onTorn={() => {
                  setTorn((t) => [...t, i]);
                  setTearing(null);
                }}
              />
            ),
          )}
        </div>

        {/* Phones: the toast is pinned to the bottom of the viewport, so it
            can't live inside the rotated flyer (that would trap position: fixed). */}
        {phone ? createPortal(toastSlot, document.body) : toastSlot}
      </div>

      <button type="button" className={s.restock} onClick={() => setTorn([])} disabled={!torn.length}>
        {torn.length ? 'put the tabs back' : 'tabs copy or open each contact'}
      </button>
    </div>
  );
}
