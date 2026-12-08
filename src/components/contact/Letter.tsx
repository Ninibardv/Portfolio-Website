import { useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { contactTabs, defaultTopic, formspreeId, letter, topics } from '../../content/contact';
import { easeOut } from '../../motion/springs';
import s from './contact.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const settle = [0.2, 0.8, 0.2, 1] as const;

function Heart() {
  return (
    <svg width="18" height="16" viewBox="0 0 24 21" aria-hidden="true">
      <path d="M12 20.5 2.6 11.6A5.6 5.6 0 0 1 10.5 3.7L12 5.2l1.5-1.5a5.6 5.6 0 0 1 7.9 7.9Z" fill="var(--pink)" />
    </svg>
  );
}

/** Fallback when no Formspree ID is set: hand the letter to the visitor's mail app. */
function mailto(topic: string, name: string, email: string, message: string) {
  const to = contactTabs.find((t) => t.kind === 'EMAIL')?.value ?? '';
  const subject = encodeURIComponent(`RE: ${topic} — from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
}

/** Pick a label, write on ruled paper, seal it in the pink envelope. */
export default function Letter() {
  const [topic, setTopic] = useState(defaultTopic);
  const [status, setStatus] = useState<Status>('idle');
  const current = topics.find((t) => t.label === topic) ?? topics[0];

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set('topic', topic);

    if (!formspreeId) {
      mailto(topic, String(data.get('name')), String(data.get('email')), String(data.get('message')));
      form.reset();
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className={s.column} style={{ flex: '1 1 520px' }}>
      <div className={s.colHead}>
        <span className={s.lbl}>Or write me a letter</span>
        <span className={s.handNote}>pick a label first</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            className={s.sent}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="status"
          >
            <motion.div
              className={s.sentEnvelope}
              initial={{ y: -30, rotate: -6, opacity: 0 }}
              animate={{ y: 0, rotate: -2, opacity: 1 }}
              transition={{ duration: 0.7, ease: settle }}
            >
              <div aria-hidden="true" className={s.sentFlap} />
              <div aria-hidden="true" className={s.sentStamp} />
            </motion.div>
            <span className={s.sentTitle}>{letter.sentTitle}</span>
            <span className={s.sentNote}>{letter.sentNote}</span>
            <button type="button" className={s.again} onClick={() => setStatus('idle')}>
              Write another
            </button>
          </motion.div>
        ) : (
          <motion.div key="write" className={s.write} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className={s.topics} role="group" aria-label="What's it about?">
              {topics.map((t) => (
                <motion.button
                  key={t.label}
                  type="button"
                  className={`${s.topic} ${t.label === topic ? s.topicOn : ''}`}
                  aria-pressed={t.label === topic}
                  onClick={() => setTopic(t.label)}
                  whileHover={{ y: -3, rotate: -1 }}
                  transition={{ duration: 0.4, ease: easeOut }}
                >
                  <span aria-hidden="true" className={s.eyelet} />
                  {t.label}
                </motion.button>
              ))}
            </div>

            <div className={s.envelopeWrap}>
              <form id="letter" className={s.paper} onSubmit={send}>
                <motion.div
                  key={topic}
                  aria-hidden="true"
                  className={s.reLabel}
                  initial={{ rotate: 20, y: -30, opacity: 0 }}
                  animate={{ rotate: 6, y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: easeOut }}
                >
                  <span className={s.eyelet} style={{ left: 10, background: 'var(--paper-light)' }} />
                  <span className={s.reKicker}>RE:</span>
                  <span className={s.reTopic}>{topic}</span>
                </motion.div>

                <div className={s.field}>
                  <span className={s.lbl}>To</span>
                  <span className={s.greeting}>{letter.greeting}</span>
                </div>
                <label className={s.field}>
                  <span className={s.lbl}>Your name</span>
                  <input className={s.fld} name="name" type="text" autoComplete="name" required placeholder={letter.namePlaceholder} />
                </label>
                <label className={s.field}>
                  <span className={s.lbl}>Your email</span>
                  <input className={s.fld} name="email" type="email" autoComplete="email" required placeholder={letter.emailPlaceholder} />
                </label>
                <label className={s.field}>
                  <span className={s.lbl}>Message</span>
                  <textarea className={`${s.fld} ${s.message}`} name="message" rows={4} required placeholder={current.prompt} />
                </label>
                {/* Honeypot for Formspree spam filtering. */}
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="visually-hidden" aria-hidden="true" />
              </form>

              <div className={s.envelopeFront}>
                <button type="submit" form="letter" className={s.seal} disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sealing…' : 'Seal & send'}
                  <Heart />
                </button>
              </div>
              <div aria-hidden="true" className={s.envelopeBack} />
            </div>

            {status === 'error' && (
              <p role="alert" className={s.error}>
                The post office is closed — try again, or take the email tab on the left.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
