import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import { SPRING_UI } from './MotionPrimitives';

export default function Navbar() {
  const scrollTo = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-nav">
      <div className="section-inner site-nav__inner">
        <a
          className="brand-link"
          href="#top"
          onClick={event => scrollTo(event, 'top')}
        >
          <span className="brand-mark">{PROFILE.initials}</span>
          <span className="brand-name">{PROFILE.name}</span>
        </a>

        <div className="nav-right">
          <nav className="nav-links" aria-label="Primary">
            <a href="#work" onClick={event => scrollTo(event, 'work')}>
              Work
            </a>
            <a href="#stack" onClick={event => scrollTo(event, 'stack')}>
              Stack
            </a>
            <a href="#contact" onClick={event => scrollTo(event, 'contact')}>
              Contact
            </a>
          </nav>

          <motion.a
            href="#contact"
            className="pill-btn pill-btn--nav"
            onClick={event => scrollTo(event, 'contact')}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_UI}
          >
            Let’s talk
          </motion.a>
        </div>
      </div>
    </header>
  );
}
