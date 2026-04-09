import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AnimatedContent({
  children,
  className = '',
  delay = 0,
  stagger = 0.1,
  once = true,
  direction = 'up',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.2 });

  const dirs = {
    up:    { y: 40 },
    down:  { y: -40 },
    left:  { x: 60 },
    right: { x: -60 },
  };

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const item = {
    hidden: { opacity: 0, ...dirs[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={container}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} variants={item}>
              {child}
            </motion.div>
          ))
        : <motion.div variants={item}>{children}</motion.div>
      }
    </motion.div>
  );
}
