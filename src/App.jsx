import { useMemo, useState } from 'react';
import {
  CodeIcon,
  CommandLineIcon,
  CpuIcon,
  Layers01Icon,
  SmartPhone01Icon
} from '@hugeicons/core-free-icons';

import GradientASCII from './components/GradientASCII';
import GlitchText from './components/GlitchText';
import RotatingText from './components/RotatingText';
import SpecularButton from './components/SpecularButton';
import CountUp from './components/CountUp';
import BranchedMenu from './components/BranchedMenu';
import FolderFloat from './components/FolderFloat';

import {
  PRINCIPLES_ITEMS,
  PROFILE,
  PROJECTS,
  SHIP_LOG,
  STACK_ITEMS
} from './data/portfolioData';

const MENU_ITEMS = [
  {
    label: 'Systems & AI Tooling',
    children: [
      { value: 'arch-sidecar', label: 'arch-sidecar', icon: CommandLineIcon },
      { value: 'neocortex', label: 'neocortex', icon: CpuIcon }
    ]
  },
  {
    label: 'Media & Mobile',
    children: [
      { value: 'anime-cli', label: 'anime-cli', icon: CodeIcon },
      { value: 'better-whisper', label: 'better-whisper', icon: SmartPhone01Icon },
      { value: 'paper-swipe', label: 'paper-swipe', icon: Layers01Icon }
    ]
  }
];

export default function App() {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [pickedStack, setPickedStack] = useState('');
  const [pickedRule, setPickedRule] = useState('');
  const [copiedClone, setCopiedClone] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeProject = useMemo(
    () => PROJECTS.find(p => p.id === selectedId) ?? PROJECTS[0],
    [selectedId]
  );

  const scrollTo = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyText = async (text, onDone) => {
    try {
      await navigator.clipboard.writeText(text);
      onDone();
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  const handleCopyClone = () => {
    copyText(activeProject.cloneCmd, () => {
      setCopiedClone(activeProject.id);
      setTimeout(() => setCopiedClone(''), 1800);
    });
  };

  const handleCopyEmail = () => {
    copyText(PROFILE.email, () => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    });
  };

  return (
    <div id="top">
      <header className="px-header">
        <a className="px-brand" href="#top">
          <span className="px-brand__dot" aria-hidden="true" />
          <span>HACKEDGHOST64</span>
        </a>
        <nav className="px-nav" aria-label="Primary">
          <a href="#stats">Metrics</a>
          <a href="#work">Projects</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero__bg">
          <GradientASCII
            colors={['#071426', '#1d4ed8', '#38bdf8', '#34d399']}
            shape="horizon"
            characters=" .:-=+*#%@"
            cellSize={16}
            density={0.88}
            glyphOpacity={0.92}
            gradientOpacity={0.8}
            glow={0.35}
            speed={0.85}
            clickEffect="wave"
          />
        </div>
        <div className="hero__scrim" />

        <div className="hero__inner">
          <div className="hero__badge">
            <span>SYS.ONLINE // @Hackedghost64</span>
          </div>

          <div className="hero__title-wrap">
            <GlitchText
              mode="slices"
              trigger="hover"
              speed={0.6}
              intensity={0.55}
              offset={8}
              shadowColors={['#38bdf8', '#34d399']}
              className="hero__glitch"
            >
              {PROFILE.name}
            </GlitchText>
          </div>

          <div className="hero__role-line">
            <span>Building:</span>
            <RotatingText
              texts={PROFILE.rotatingRoles}
              effect="slide"
              direction="up"
              highlight
              highlightColor="#121723"
              staggerFrom="last"
              staggerDuration={0.02}
              rotationInterval={2200}
              mainClassName="hero__rotating"
              style={{ color: '#38bdf8' }}
            />
          </div>

          <p className="hero__lede">{PROFILE.tagline}</p>

          <div className="hero__actions">
            <SpecularButton
              size="md"
              radius={4}
              tint="#38bdf8"
              tintOpacity={0.14}
              textColor="#e6edf3"
              lineColor="#38bdf8"
              baseColor="#232b3e"
              onClick={() => scrollTo('work')}
            >
              Inspect Projects
            </SpecularButton>

            <SpecularButton
              size="md"
              radius={4}
              tint="#ffffff"
              tintOpacity={0.04}
              textColor="#e6edf3"
              lineColor="#34d399"
              baseColor="#232b3e"
              onClick={() => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer')}
            >
              GitHub @Hackedghost64
            </SpecularButton>
          </div>
        </div>
      </section>

      <main className="container">
        <section id="stats" className="px-section" aria-labelledby="stats-h">
          <div className="section-head">
            <h2 id="stats-h">01 // TELEMETRY</h2>
            <p>Verified numbers from shipped repos.</p>
          </div>

          <div className="stats-grid">
            {PROFILE.stats.map(stat => (
              <div key={stat.label} className="px-card stat-card">
                <CountUp
                  from={0}
                  to={stat.value}
                  suffix={stat.suffix}
                  mode="roll"
                  easing="easeOut"
                  duration={1.5}
                  replayOnHover
                  className="stat-card__num"
                />
                <span className="stat-card__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="work" className="px-section" aria-labelledby="work-h">
          <div className="section-head">
            <h2 id="work-h">02 // REPOSITORIES</h2>
            <p>Select a node in the tree to inspect its architecture.</p>
          </div>

          <div className="explorer">
            <div className="px-card explorer__menu">
              <BranchedMenu
                items={MENU_ITEMS}
                defaultOpen={[0, 1]}
                defaultActive={selectedId}
                onSelect={value => setSelectedId(value)}
                color="#e6edf3"
                accentColor="#38bdf8"
                lineColor="#232b3e"
                width={230}
                rowHeight={38}
                indent={38}
                radius={2}
                fontSize={13}
              />
            </div>

            <article className="px-card explorer__window">
              <div className="window-bar">
                <span className="window-bar__dots" aria-hidden="true">
                  <span style={{ background: '#f43f5e' }} />
                  <span style={{ background: '#fbbf24' }} />
                  <span style={{ background: '#34d399' }} />
                </span>
                <span className="window-bar__title">
                  ~/Hackedghost64/{activeProject.id}
                </span>
              </div>

              <div className="window-body">
                <div className="explorer__split">
                  <div>
                    <div className="project-top">
                      <h3>{activeProject.title}</h3>
                      <p className="project-sub">{activeProject.subtitle}</p>
                    </div>

                    <p className="project-summary">{activeProject.summary}</p>

                    <ul className="project-facts">
                      {activeProject.facts.map(fact => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>

                    <div className="tag-row">
                      {activeProject.stack.map(tag => (
                        <span key={tag} className="px-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <a
                      className="repo-link"
                      href={activeProject.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open {activeProject.id} on GitHub →
                    </a>
                  </div>

                  <div className="preview-pane">
                    <div className="preview-frame">
                      <img
                        src={activeProject.image}
                        alt={activeProject.imageAlt}
                        loading="lazy"
                      />
                    </div>
                    <div className="clone-bar">
                      <code className="clone-bar__cmd" title={activeProject.cloneCmd}>
                        $ {activeProject.cloneCmd}
                      </code>
                      <button
                        type="button"
                        className="clone-bar__btn"
                        data-copied={copiedClone === activeProject.id ? '' : undefined}
                        onClick={handleCopyClone}
                      >
                        {copiedClone === activeProject.id ? 'COPIED' : 'COPY'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="stack" className="px-section" aria-labelledby="stack-h">
          <div className="section-head">
            <h2 id="stack-h">03 // STACK &amp; SHIP LOG</h2>
            <p>Interactive folders + recent GitHub activity.</p>
          </div>

          <div className="stack-grid">
            <div className="folders-pair">
              <div className="px-card folder-box">
                <FolderFloat
                  items={STACK_ITEMS}
                  label="Core Stack"
                  sublabel="8 tools"
                  trigger="hover"
                  closeOnSelect={false}
                  physics
                  drift={0.45}
                  onSelect={val => setPickedStack(val)}
                  folderColor="#121723"
                  frontColor="#1b2336"
                  paperColor="#38bdf8"
                  itemColor="#07080d"
                  itemTextColor="#38bdf8"
                  labelColor="#e6edf3"
                  width={184}
                  height={136}
                  radius={4}
                  spread={150}
                />
                <div className="folder-box__hint">
                  {pickedStack ? (
                    <>
                      Tool: <strong>{pickedStack}</strong>
                    </>
                  ) : (
                    'Hover / drag pills'
                  )}
                </div>
              </div>

              <div className="px-card folder-box">
                <FolderFloat
                  items={PRINCIPLES_ITEMS}
                  label="How I Build"
                  sublabel="4 rules"
                  trigger="hover"
                  closeOnSelect={false}
                  physics
                  drift={0.45}
                  onSelect={val => setPickedRule(val)}
                  folderColor="#121723"
                  frontColor="#1b2336"
                  paperColor="#34d399"
                  itemColor="#07080d"
                  itemTextColor="#34d399"
                  labelColor="#e6edf3"
                  width={184}
                  height={136}
                  radius={4}
                  spread={150}
                />
                <div className="folder-box__hint">
                  {pickedRule ? (
                    <>
                      Rule: <strong>{pickedRule}</strong>
                    </>
                  ) : (
                    'Deterministic defaults'
                  )}
                </div>
              </div>
            </div>

            <div className="px-card ship-log">
              <div className="ship-log__head">
                <span className="ship-log__title">RECENT_SHIP_LOG</span>
                <span className="ship-log__meta">github.com/Hackedghost64</span>
              </div>
              <ul className="ship-log__list">
                {SHIP_LOG.map(item => (
                  <li key={item.repo} className="ship-log__row">
                    <a
                      className="ship-log__repo"
                      href={`https://github.com/Hackedghost64/${item.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.repo}
                    </a>
                    <span className="ship-log__lang">[{item.lang}]</span>
                    <span className="ship-log__note">{item.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="px-section px-section--last" aria-labelledby="contact-h">
          <div className="px-card contact-box">
            <div>
              <h2 id="contact-h">04 // CONTACT</h2>
              <p>Direct email or GitHub. No forms, no trackers.</p>
            </div>
            <div className="contact-actions">
              <SpecularButton
                size="md"
                radius={4}
                tint="#34d399"
                tintOpacity={0.14}
                textColor="#e6edf3"
                lineColor="#34d399"
                baseColor="#232b3e"
                onClick={handleCopyEmail}
              >
                {copiedEmail ? '[COPIED] ' + PROFILE.email : 'Copy ' + PROFILE.email}
              </SpecularButton>
              <SpecularButton
                size="md"
                radius={4}
                tint="#38bdf8"
                tintOpacity={0.08}
                textColor="#e6edf3"
                lineColor="#38bdf8"
                baseColor="#232b3e"
                onClick={() => window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer')}
              >
                github.com/{PROFILE.handle}
              </SpecularButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-footer">
        <span>© 2026 {PROFILE.name} (@{PROFILE.handle})</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
