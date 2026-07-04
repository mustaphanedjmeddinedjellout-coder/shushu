import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import useTypewriter from '../hooks/useTypewriter';

export const LETTER_TEXT = `My love,

Sorry, from the deepest part of my heart,
for failing you so many times.

I know it's been hard for you.

I know I did so many things wrong.

(sending that "hi" wasn't one of them 😌)

And now I want to say I'm sorry
for everything I did in the past.

And I'm asking you for this...`;

/**
 * The letter itself — typed slowly inside the opened moon,
 * in warm ivory serif, like handwriting made of light.
 * Tapping it reveals the rest at once.
 */
export default function Letter({ onDone }) {
  const reduceMotion = useReducedMotion();
  const { output, done, skip } = useTypewriter(LETTER_TEXT, {
    charDelay: 30,
    startDelay: 1700,
    instant: !!reduceMotion,
  });
  const scrollRef = useRef(null);
  const notified = useRef(false);

  // keep the newest words in view as they appear
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [output]);

  useEffect(() => {
    if (done && !notified.current) {
      notified.current = true;
      onDone?.();
    }
  }, [done, onDone]);

  return (
    <div
      className="relative"
      onClick={() => !done && skip()}
      role="article"
      aria-label="A letter for you"
    >
      <div
        ref={scrollRef}
        className="letter-scroll max-h-[58dvh] overflow-y-auto whitespace-pre-line px-7 py-8 font-display text-[15.5px] italic leading-[1.95] text-moonglow/95"
      >
        {output}
        {!done && (
          <motion.span
            className="ml-[2px] inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-moonglow"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          />
        )}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: done ? 0 : 0.3 }}
        transition={{ delay: 3, duration: 1 }}
        className="pb-3 text-center font-sans text-[10px] tracking-widest text-white"
        aria-hidden="true"
      >
        tap to read it all at once
      </motion.p>
    </div>
  );
}
