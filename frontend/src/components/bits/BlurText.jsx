import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function BlurText({
  text = '',
  className = '',
  delay = 0,
  direction = 'up',   // 'up' | 'down' | 'left' | 'right'
  once = true,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.3 });

  const dirs = {
    up:    { y: 30 },
    down:  { y: -30 },
    left:  { x: 30 },
    right: { x: -30 },
  };

  return (
    <motion.span
      ref={ref}
      className={`inline-block ${className}`}
      initial={{ opacity: 0, filter: 'blur(12px)', ...dirs[direction] }}
      animate={isInView
        ? { opacity: 1, filter: 'blur(0px)', x: 0, y: 0 }
        : { opacity: 0, filter: 'blur(12px)', ...dirs[direction] }
      }
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {text}
    </motion.span>
  );
}
