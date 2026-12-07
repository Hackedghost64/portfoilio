import { motion, useReducedMotion } from 'motion/react';

export const EASE_EXPO = [0.16, 1, 0.3, 1];
export const SPRING_UI = { type: 'spring', stiffness: 440, damping: 32 };
export const VIEWPORT_ONCE = { once: true, amount: 'some' };

export function Reveal({ children, delay = 0, y = 18, className = '' }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reduced ? 0.16 : 0.55,
        delay: reduced ? 0 : delay,
        ease: EASE_EXPO
      }}
    >
      {children}
    </motion.div>
  );
}
