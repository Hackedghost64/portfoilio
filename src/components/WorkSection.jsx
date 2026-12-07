import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ALL_REPOS, FEATURED_PROJECT, PROFILE, PROJECTS } from '../data/portfolioData';
import { EASE_EXPO, Reveal, SPRING_UI, VIEWPORT_ONCE } from './MotionPrimitives';
import { AstTreeVisual, ProjectVisual } from './ProjectVisuals';

function ProjectCard({ project, index, onInspect }) {
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();

  return (
    <motion.article
      className="project-card"
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reduced ? 0.16 : 0.55,
        delay: reduced ? 0 : (index % 2) * 0.08,
        ease: EASE_EXPO
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`project-card__visual${project.visualType === 'rings' ? ' project-card__visual--rings' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`Inspect ${project.title} details`}
        onClick={() => onInspect(project)}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            onInspect(project);
          }
        }}
      >
        <ProjectVisual project={project} isHovered={hovered} />
      </div>

      <div className="project-card__body">
        <div className="project-card__top">
          <span className="project-card__kicker">{project.kicker}</span>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="arrow-btn"
            aria-label={`Open ${project.title} on GitHub`}
          >
            ↗
          </a>
        </div>

        <button
          type="button"
          className="project-card__title-btn"
          onClick={() => onInspect(project)}
        >
          {project.title}
        </button>

        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__tags">
          {project.tags.map(tag => (
            <span key={tag} className="tag-chip">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkSection({ onInspectProject }) {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const reduced = useReducedMotion();

  return (
    <section id="work" className="band" aria-labelledby="work-heading">
      <div className="section-inner band__inner">
        <Reveal>
          <div className="section-header">
            <div className="section-header__left">
              <p className="section-eyebrow">01 / Selected work</p>
              <h2 id="work-heading" className="section-title">
                <span className="section-title__line1">Things I’ve shipped,</span>
                <span className="section-title__line2">and a few still cooking.</span>
              </h2>
            </div>

            <p className="section-blurb">
              Built solo and directed through AI coding agents. Every project started as a problem I wanted gone.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <article className="featured-card">
            <div className="featured-card__content">
              <div className="featured-card__top">
                <span className="featured-card__label">{FEATURED_PROJECT.kicker}</span>
                {FEATURED_PROJECT.tags.map(tag => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="featured-card__main">
                <h3 className="featured-card__title">{FEATURED_PROJECT.title}</h3>
                <p className="featured-card__desc">{FEATURED_PROJECT.description}</p>
              </div>

              <div className="featured-card__actions">
                <button
                  type="button"
                  className="featured-card__cta"
                  onClick={() => onInspectProject(FEATURED_PROJECT)}
                >
                  <span>{FEATURED_PROJECT.ctaLabel}</span>
                  <span className="cta-arrow" aria-hidden="true">→</span>
                </button>
                <a
                  href={FEATURED_PROJECT.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="featured-card__repo-pill"
                >
                  Hackedghost64/arch-sidecar ↗
                </a>
              </div>
            </div>

            <div className="featured-card__visual">
              <AstTreeVisual
                fileName={FEATURED_PROJECT.astFile}
                nodes={FEATURED_PROJECT.astNodes}
              />
            </div>
          </article>
        </Reveal>

        <div className="project-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={onInspectProject}
            />
          ))}
        </div>

        <Reveal>
          <div className="more-work">
            <p className="more-work__text">
              More experiments, tools and half-finished ideas live on GitHub.
            </p>

            <div className="more-work__actions">
              <motion.button
                type="button"
                className="pill-btn pill-btn--sm"
                onClick={() => setArchiveOpen(prev => !prev)}
                aria-expanded={archiveOpen}
                aria-controls="repo-archive-list"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_UI}
              >
                {archiveOpen ? 'Hide repo index −' : `All ${ALL_REPOS.length} repos +`}
              </motion.button>

              <motion.a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--sm"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_UI}
              >
                github.com/{PROFILE.handle} ↗
              </motion.a>
            </div>
          </div>
        </Reveal>

        <AnimatePresence initial={false}>
          {archiveOpen && (
            <motion.div
              id="repo-archive-list"
              className="repo-archive"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0.14 : 0.28, ease: EASE_EXPO }}
            >
              {ALL_REPOS.map(repo => (
                <div key={repo.name} className="repo-archive__row">
                  <span className="repo-archive__name">{repo.name}</span>
                  <span className="repo-archive__lang">{repo.lang}</span>
                  <span className="repo-archive__summary">{repo.summary}</span>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="repo-archive__link"
                  >
                    GitHub ↗
                  </a>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
