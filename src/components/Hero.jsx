import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from 'motion/react';
import heroGlow from '../assets/figma/hero-glow.svg';
import terminalDot from '../assets/figma/terminal-dot.svg';
import divyamHero from '../assets/divyam-hero.png';
import { PROFILE } from '../data/portfolioData';
import { EASE_EXPO, SPRING_UI } from './MotionPrimitives';

export default function Hero() {
  const [sessionIndex, setSessionIndex] = useState(0);
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const activeSession = PROFILE.terminalSessions[sessionIndex];

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.65 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.65 });

  const portraitX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const portraitY = useTransform(smoothY, [-1, 1], [-3, 0]);
  const portraitRotate = useTransform(smoothX, [-1, 1], [-1.3, 1.3]);
  const glowX = useTransform(smoothX, [-1, 1], [14, -14]);
  const glowY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handleMouseMove = event => {
    if (reduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(Math.max(-1, Math.min(1, nx)));
    pointerY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const cycleSession = () => {
    setSessionIndex(prev => (prev + 1) % PROFILE.terminalSessions.length);
  };

  const scrollToWork = event => {
    event.preventDefault();
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="hero"
      aria-label="Introduction"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="hero__glow"
        aria-hidden="true"
        style={reduced ? undefined : { x: glowX, y: glowY }}
      >
        <div className="hero__glow-inner">
          <img src={heroGlow} alt="" width={1200} height={1200} />
        </div>
      </motion.div>

      <div className="section-inner hero__inner">
        <div className="hero__grid-lines" aria-hidden="true">
          <span className="hero__grid-line hero__grid-line--1" />
          <span className="hero__grid-line hero__grid-line--2" />
          <span className="hero__grid-line hero__grid-line--3" />
          <span className="hero__grid-line hero__grid-line--4" />
          <span className="hero__grid-line hero__grid-line--5" />
        </div>

        <div className="hero__stage">
          <div className="hero__left">
            <motion.h1
              className="hero__headline"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.16 : 0.65, ease: EASE_EXPO }}
            >
              <span className="hero__headline-line1">I build the tools</span>
              <span className="hero__headline-line2">
                that build <span className="hero__headline-accent">software.</span>
              </span>
            </motion.h1>

            <motion.div
              className="hero__intro-stack"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.16 : 0.6, delay: reduced ? 0 : 0.14, ease: EASE_EXPO }}
            >
              <p className="hero__intro">{PROFILE.tagline}</p>

              <div className="hero__actions">
                <motion.a
                  href="#work"
                  onClick={scrollToWork}
                  className="pill-btn pill-btn--accent"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_UI}
                >
                  View selected work ↓
                </motion.a>
                <motion.a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--ghost"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_UI}
                >
                  GitHub ↗
                </motion.a>
              </div>
            </motion.div>

            <motion.button
              type="button"
              className="terminal-card"
              onClick={cycleSession}
              aria-label="Cycle live terminal command preview"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0.16 : 0.6, delay: reduced ? 0 : 0.2, ease: EASE_EXPO }}
              whileTap={{ scale: 0.985 }}
            >
              <div className="terminal-card__header">
                <div className="terminal-card__dots-title">
                  <img src={terminalDot} alt="" width={9} height={9} />
                  <img src={terminalDot} alt="" width={9} height={9} />
                  <img src={terminalDot} alt="" width={9} height={9} />
                  <span className="terminal-card__title">{activeSession.title}</span>
                </div>
                <span className="terminal-card__cycle">next ↻</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSession.cmd}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EASE_EXPO }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}
                >
                  <p className="terminal-card__line terminal-card__line--cmd">
                    <span className="terminal-card__glyph">$ </span>
                    {activeSession.cmd}
                  </p>
                  {activeSession.steps.map(step => (
                    <p
                      key={step.text}
                      className={`terminal-card__line terminal-card__line--${step.tone}`}
                    >
                      {step.prefix ? (
                        <>
                          <span className="terminal-card__glyph">{step.prefix} </span>
                          {step.text}
                        </>
                      ) : (
                        step.text
                      )}
                    </p>
                  ))}
                </motion.div>
              </AnimatePresence>

              <div className="terminal-card__cursor" aria-hidden="true" />
            </motion.button>
          </div>

          <motion.div
            className="hero-portrait"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: reduced ? 0.16 : 0.7, delay: reduced ? 0 : 0.14, ease: EASE_EXPO }}
            style={
              reduced
                ? undefined
                : {
                    x: portraitX,
                    y: portraitY,
                    rotate: portraitRotate,
                    transformOrigin: 'bottom center'
                  }
            }
          >
            <img
              src={divyamHero}
              alt="3D Ghibli-style cartoon portrait of Divyam Gupta"
              width={1024}
              height={1024}
            />
          </motion.div>
        </div>

        <motion.div
          className="meta-wrap"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0.16 : 0.55, delay: reduced ? 0 : 0.24, ease: EASE_EXPO }}
        >
          <div className="meta-strip">
            {PROFILE.meta.map(item => (
              <div key={item.label} className="meta-cell">
                <span className="meta-cell__label">{item.label}</span>
                <span className="meta-cell__value">{item.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
