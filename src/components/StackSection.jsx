import { motion, useReducedMotion } from 'motion/react';
import { STACK_GROUPS, WORK_STEPS } from '../data/portfolioData';
import { EASE_EXPO, Reveal, SPRING_UI, VIEWPORT_ONCE } from './MotionPrimitives';

export default function StackSection() {
  const reduced = useReducedMotion();

  return (
    <section id="stack" className="band" aria-labelledby="stack-heading">
      <div className="section-inner band__inner">
        <Reveal>
          <div className="section-header">
            <div className="section-header__left">
              <p className="section-eyebrow">02 / Stack</p>
              <h2 id="stack-heading" className="section-title">
                <span className="section-title__line1">The stack,</span>
                <span className="section-title__line2">and how I work.</span>
              </h2>
            </div>

            <p className="section-blurb">
              Four years of picking tools by what ships fastest and breaks least, then pointing AI agents at the boring parts.
            </p>
          </div>
        </Reveal>

        <div className="skills-table">
          {STACK_GROUPS.map((group, rowIdx) => (
            <motion.div
              key={group.label}
              className="skill-row"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: reduced ? 0.15 : 0.45,
                delay: reduced ? 0 : rowIdx * 0.05,
                ease: EASE_EXPO
              }}
            >
              <span className="skill-row__label">{group.label}</span>
              <div className="skill-row__pills">
                {group.items.map(item => (
                  <motion.span
                    key={item}
                    className="skill-pill"
                    whileHover={reduced ? undefined : { y: -2 }}
                    transition={SPRING_UI}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="how-i-work">
          {WORK_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              className="work-step"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: reduced ? 0.15 : 0.5,
                delay: reduced ? 0 : idx * 0.08,
                ease: EASE_EXPO
              }}
            >
              <span className="work-step__num">{step.number}</span>
              <h3 className="work-step__title">{step.title}</h3>
              <p className="work-step__desc">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
