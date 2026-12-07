import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="section-inner site-footer__inner">
        <span className="site-footer__muted">© 2026 {PROFILE.name}</span>
        <span className="site-footer__muted">Built in India · @{PROFILE.handle}</span>
        <a
          href="#top"
          onClick={scrollToTop}
          className="site-footer__top"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
