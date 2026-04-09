import { useState, useEffect, useRef, useCallback } from 'react';
import { useInView } from 'framer-motion';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export default function DecryptedText({
  text = '',
  className = '',
  speed = 40,
  once = true,
  revealDelay = 0,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.5 });
  const [display, setDisplay] = useState(text.replace(/./g, '\u00A0'));
  const [started, setStarted] = useState(false);

  const scramble = useCallback(() => {
    let revealed = 0;
    const target = text;
    const interval = setInterval(() => {
      setDisplay(
        target
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' ';
            if (i < revealed) return target[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      revealed++;
      if (revealed > target.length) {
        clearInterval(interval);
        setDisplay(target);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  useEffect(() => {
    if (isInView && !started) {
      setStarted(true);
      const timer = setTimeout(scramble, revealDelay);
      return () => clearTimeout(timer);
    }
  }, [isInView, started, scramble, revealDelay]);

  return (
    <span ref={ref} className={`font-mono ${className}`}>
      {display}
    </span>
  );
}
