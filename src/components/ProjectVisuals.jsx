import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import astDot from '../assets/figma/ast-dot.svg';
import astDotAccent from '../assets/figma/ast-dot-accent.svg';
import ring150 from '../assets/figma/ring-150.svg';
import ring230 from '../assets/figma/ring-230.svg';
import ring320 from '../assets/figma/ring-320.svg';
import { EASE_EXPO, SPRING_UI, VIEWPORT_ONCE } from './MotionPrimitives';

export function AstTreeVisual({ fileName, nodes }) {
  const defaultNode = nodes.find(n => n.defaultActive)?.id ?? nodes[nodes.length - 1].id;
  const [activeId, setActiveId] = useState(defaultNode);
  const reduced = useReducedMotion();

  return (
    <div
      className="ast-panel"
      onMouseLeave={() => setActiveId(defaultNode)}
    >
      <div className="ast-panel__header">
        <span className="ast-panel__header-title">syntax tree</span>
        <span>{fileName}</span>
      </div>

      {nodes.map(node => {
        const isActive = node.id === activeId;

        return (
          <button
            key={node.id}
            type="button"
            className={`ast-row${node.indent === 0 ? ' ast-row--root' : ''}${isActive ? ' ast-row--active' : ''}`}
            style={{ '--ast-indent': node.indent }}
            onMouseEnter={() => setActiveId(node.id)}
            onFocus={() => setActiveId(node.id)}
            onClick={() => setActiveId(node.id)}
          >
            {isActive && (
              <motion.span
                layoutId="ast-active-bg"
                className="ast-row__active-bg"
                transition={reduced ? { duration: 0.12 } : SPRING_UI}
              />
            )}

            <span className="ast-row__node">
              <img
                src={isActive ? astDotAccent : astDot}
                alt=""
                width={6}
                height={6}
                className="ast-row__dot"
              />
              <span className="ast-row__text">{node.label}</span>
            </span>

            {isActive && <span className="ast-row__badge">{node.tag}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function ProjectVisual({ project, isHovered }) {
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(false);

  if (project.visualType === 'bars') {
    return (
      <>
        <div className="project-card__visual-head">
          <span className="visual-label-muted">{project.visualHeader.left}</span>
          <span className="visual-label-accent">{project.visualHeader.right}</span>
        </div>
        <motion.div
          className="bars-chart"
          aria-hidden="true"
          viewport={VIEWPORT_ONCE}
          onViewportEnter={() => setInView(true)}
        >
          {project.bars.map((bar, idx) => {
            const targetScale = !inView
              ? (reduced ? 1 : 0.2)
              : !reduced && isHovered
                ? (bar.accent ? 1.07 : 0.94 + ((idx % 3) * 0.04))
                : 1;

            return (
              <motion.span
                key={idx}
                className={`bars-chart__bar${bar.accent ? ' bars-chart__bar--accent' : ''}`}
                style={{ height: `${bar.height}px` }}
                initial={reduced ? { opacity: 0 } : { scaleY: 0.2, opacity: 0.25 }}
                animate={{
                  scaleY: reduced ? 1 : targetScale,
                  opacity: inView ? 1 : 0.25
                }}
                transition={{
                  duration: reduced ? 0.15 : 0.48,
                  delay: reduced || isHovered ? 0 : idx * 0.015,
                  ease: EASE_EXPO
                }}
              />
            );
          })}
        </motion.div>
      </>
    );
  }

  if (project.visualType === 'terminal') {
    const { cmd, status, progress } = project.terminalVisual;
    const fillTarget = !inView
      ? (reduced ? progress : 0)
      : !reduced && isHovered
        ? Math.min(1, progress + 0.14)
        : progress;

    return (
      <>
        <div className="project-card__visual-head">
          <span className="visual-label-muted">{project.visualHeader.left}</span>
          <span className="visual-label-accent">{project.visualHeader.right}</span>
        </div>
        <motion.div
          className="terminal-visual"
          viewport={VIEWPORT_ONCE}
          onViewportEnter={() => setInView(true)}
        >
          <p className="terminal-visual__line terminal-visual__line--cmd">
            <span className="terminal-card__glyph">$ </span>
            {cmd}
          </p>
          <p className="terminal-visual__line terminal-visual__line--status">
            <span className="terminal-card__glyph">▶ </span>
            {status}
          </p>
          <div className="progress-track" aria-hidden="true">
            <motion.div
              className="progress-track__fill"
              initial={reduced ? { opacity: 0 } : { scaleX: 0 }}
              animate={{
                scaleX: reduced ? progress : fillTarget,
                opacity: inView ? 1 : 0
              }}
              transition={{ duration: reduced ? 0.15 : 0.75, ease: EASE_EXPO }}
            />
          </div>
        </motion.div>
      </>
    );
  }

  if (project.visualType === 'rings') {
    return (
      <>
        <div className="project-card__visual-head">
          <span className="visual-label-muted">{project.visualHeader.left}</span>
          {project.visualHeader.right && (
            <span className="visual-label-accent">{project.visualHeader.right}</span>
          )}
        </div>
        <div className="rings-stage" aria-hidden="true">
          <img src={ring150} alt="" width={150} height={150} className="ring-svg ring-svg--150" />
          <img src={ring230} alt="" width={230} height={230} className="ring-svg ring-svg--230" />
          <img src={ring320} alt="" width={320} height={320} className="ring-svg ring-svg--320" />
          <svg
            className="lock-emblem"
            width="72"
            height="72"
            viewBox="0 0 72 72"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="12"
              y="18"
              width="48"
              height="34"
              rx="6"
              stroke="#D6FF4D"
              strokeWidth="3.2"
            />
            <path
              d="M31 28L44 35L31 42V28Z"
              stroke="#D6FF4D"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M26 58H46"
              stroke="#D6FF4D"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </>
    );
  }

  if (project.visualType === 'waveform') {
    return (
      <>
        <div className="project-card__visual-head">
          <span className="visual-label-muted">{project.visualHeader.left}</span>
          <span className="visual-label-accent">{project.visualHeader.right}</span>
        </div>
        <motion.div
          className="waveform-bars"
          aria-hidden="true"
          viewport={VIEWPORT_ONCE}
          onViewportEnter={() => setInView(true)}
        >
          {project.waveform.map((bar, idx) => (
            <motion.span
              key={idx}
              className={`waveform-bars__bar${bar.accent ? ' waveform-bars__bar--accent' : ''}`}
              style={{ height: `${bar.height}px` }}
              initial={reduced ? { opacity: 0 } : { scaleY: 0.35, opacity: 0.3 }}
              animate={
                !inView
                  ? { scaleY: reduced ? 1 : 0.35, opacity: 0.3 }
                  : !reduced && isHovered
                    ? {
                        opacity: 1,
                        scaleY: [1, bar.accent ? 1.24 : 0.72 + ((idx % 4) * 0.14), 1]
                      }
                    : { scaleY: 1, opacity: 1 }
              }
              transition={
                !reduced && isHovered
                  ? {
                      duration: 0.9,
                      repeat: Infinity,
                      repeatType: 'mirror',
                      delay: (idx % 6) * 0.08,
                      ease: 'easeInOut'
                    }
                  : {
                      duration: reduced ? 0.15 : 0.45,
                      delay: reduced ? 0 : idx * 0.012,
                      ease: EASE_EXPO
                    }
              }
            />
          ))}
        </motion.div>
      </>
    );
  }

  return null;
}
