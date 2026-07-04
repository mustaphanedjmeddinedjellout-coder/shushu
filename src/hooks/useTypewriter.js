import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Types `text` character by character with natural pauses at
 * punctuation and line breaks — like someone actually writing it.
 *
 * Returns { output, done, skip } where skip() reveals everything at once
 * (for the impatient — she knows who she is).
 */
export default function useTypewriter(
  text,
  { charDelay = 34, startDelay = 0, enabled = true, instant = false } = {}
) {
  const [count, setCount] = useState(0);
  const indexRef = useRef(0);
  const timerRef = useRef(null);

  const done = count >= text.length;

  const skip = useCallback(() => {
    clearTimeout(timerRef.current);
    indexRef.current = text.length;
    setCount(text.length);
  }, [text.length]);

  useEffect(() => {
    if (!enabled) return undefined;
    if (instant) {
      skip();
      return undefined;
    }

    const pauseAfter = (ch, next) => {
      if (ch === '\n' && next === '\n') return 520; // paragraph breath
      if (ch === '\n') return 300;
      if ('.!?…'.includes(ch)) return 380;
      if (',;:'.includes(ch)) return 180;
      return 0;
    };

    const tick = () => {
      if (indexRef.current >= text.length) return;
      const ch = text[indexRef.current];
      indexRef.current += 1;
      setCount(indexRef.current);
      const delay =
        charDelay +
        Math.random() * 22 + // human wobble
        pauseAfter(ch, text[indexRef.current]);
      timerRef.current = setTimeout(tick, delay);
    };

    timerRef.current = setTimeout(tick, indexRef.current === 0 ? startDelay : 0);
    return () => clearTimeout(timerRef.current);
  }, [text, charDelay, startDelay, enabled, instant, skip]);

  return { output: text.slice(0, count), done, skip };
}
