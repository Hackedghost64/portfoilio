import { motion } from 'motion/react';
import contactGlow from '../assets/figma/contact-glow.svg';
import { PROFILE } from '../data/portfolioData';
import { Reveal, SPRING_UI } from './MotionPrimitives';

export default function ContactSection({ onCopy }) {
  const handleEmailClick = () => {
    onCopy(PROFILE.email, `${PROFILE.email} copied`);
  };

  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-heading">
      <div className="contact__glow" aria-hidden="true">
        <img src={contactGlow} alt="" width={1340} height={960} />
      </div>

      <div className="section-inner contact-band__inner">
        <Reveal>
          <p className="section-eyebrow">03 / Contact</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 id="contact-heading" className="contact__headline">
            <span className="contact__headline-line1">Let’s build something</span>
            <span className="contact__headline-line2">
              worth <span className="contact__headline-accent">shipping.</span>
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="contact__blurb">
            Open to freelance projects and full-time roles. Send a short note about what you’re building.
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="contact__actions">
            <motion.a
              href={`mailto:${PROFILE.email}`}
              onClick={handleEmailClick}
              className="pill-btn pill-btn--lg-accent"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_UI}
            >
              {PROFILE.email} ↗
            </motion.a>

            <motion.a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--lg-ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_UI}
            >
              github.com/{PROFILE.handle}
            </motion.a>

            <motion.button
              type="button"
              onClick={handleEmailClick}
              className="pill-btn pill-btn--lg-ghost"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_UI}
            >
              Copy email
            </motion.button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
