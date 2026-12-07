import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_EXPO } from './MotionPrimitives';

const SIGNATURE_PATH =
  'M 0 108 L 355 108 ' +
  // d
  'C 378 108, 392 96, 396 80 ' +
  'C 398 66, 378 66, 372 86 ' +
  'C 366 106, 384 114, 402 102 ' +
  'C 414 94, 424 58, 426 30 ' +
  'C 427 20, 421 48, 419 88 ' +
  'C 418 106, 428 110, 444 100 ' +
  // i
  'L 456 76 ' +
  'C 457 92, 458 108, 472 102 ' +
  // v
  'C 482 96, 488 76, 494 76 ' +
  'C 500 76, 506 106, 516 106 ' +
  'C 526 106, 536 76, 544 76 ' +
  // y
  'C 550 76, 554 106, 566 104 ' +
  'C 578 102, 588 76, 592 76 ' +
  'C 588 112, 582 146, 566 150 ' +
  'C 554 152, 560 124, 590 104 ' +
  // a
  'C 608 92, 622 76, 632 78 ' +
  'C 640 80, 616 108, 612 100 ' +
  'C 608 92, 632 74, 638 78 ' +
  'C 638 94, 640 106, 654 100 ' +
  // m
  'C 664 94, 670 76, 678 78 ' +
  'C 686 80, 686 104, 690 104 ' +
  'C 694 104, 704 76, 714 78 ' +
  'C 724 80, 722 104, 728 104 ' +
  'C 734 104, 744 76, 754 78 ' +
  'C 764 80, 762 106, 782 108 ' +
  'L 1200 108';

export default function SplashOpener({ onComplete }) {
  const reduced = useReducedMotion();
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    if (reduced) {
      const doneTimer = setTimeout(onComplete, 180);
      return () => clearTimeout(doneTimer);
    }

    const splitTimer = setTimeout(() => setSplitting(true), 1420);
    const doneTimer = setTimeout(onComplete, 2120);

    const onKeyDown = event => {
      if (event.key === 'Escape' || event.key === ' ' || event.key === 'Enter') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reduced, onComplete]);

  if (reduced) {
    return (
      <motion.div
        className="splash-opener splash-opener--reduced"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="splash-opener"
      role="presentation"
      onClick={onComplete}
      title="Click to skip intro"
    >
      <motion.div
        className="splash-curtain splash-curtain--top"
        initial={{ y: '0%' }}
        animate={splitting ? { y: '-100%' } : { y: '0%' }}
        transition={{ duration: 0.68, ease: EASE_EXPO }}
      />

      <motion.div
        className="splash-curtain splash-curtain--bottom"
        initial={{ y: '0%' }}
        animate={splitting ? { y: '100%' } : { y: '0%' }}
        transition={{ duration: 0.68, ease: EASE_EXPO }}
      />

      <motion.div
        className="splash-seam"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={
          splitting
            ? { opacity: 0, scaleX: 1 }
            : { opacity: [0, 0.7, 0.35], scaleX: 1 }
        }
        transition={{ duration: 0.55, delay: 1.05, ease: EASE_EXPO }}
      />

      <motion.div
        className="splash-signature-wrap"
        initial={{ opacity: 1 }}
        animate={splitting ? { opacity: 0, scale: 1.02 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: EASE_EXPO }}
      >
        <svg
          className="splash-signature-svg"
          viewBox="0 0 1200 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Divyam"
        >
          <defs>
            <linearGradient id="splashLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d6ff4d" stopOpacity="0.35" />
              <stop offset="30%" stopColor="#d6ff4d" stopOpacity="1" />
              <stop offset="70%" stopColor="#f2f2ee" stopOpacity="1" />
              <stop offset="100%" stopColor="#d6ff4d" stopOpacity="0.5" />
            </linearGradient>
          </defs>

          <motion.path
            d={SIGNATURE_PATH}
            stroke="url(#splashLineGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0.9 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.38, ease: [0.42, 0, 0.22, 1] }}
          />

          <motion.circle
            cx="460"
            cy="55"
            r="3"
            fill="#d6ff4d"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.16, delay: 0.62, ease: EASE_EXPO }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
