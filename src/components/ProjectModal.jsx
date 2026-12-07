import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_EXPO, SPRING_UI } from './MotionPrimitives';

export default function ProjectModal({ project, onClose, onCopy }) {
  const [copiedClone, setCopiedClone] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    setCopiedClone(false);
    if (!project) return undefined;

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const handleCopyClone = () => {
    if (!project) return;
    onCopy(project.cloneCmd, 'Clone command copied');
    setCopiedClone(true);
    setTimeout(() => setCopiedClone(false), 1800);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={event => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            className="modal-panel"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reduced ? 0.14 : 0.26, ease: EASE_EXPO }}
          >
            <div className="modal-header">
              <div>
                <p className="modal-kicker">{project.kicker}</p>
                <h3 id="modal-project-title" className="modal-title">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="modal-subtitle">{project.subtitle}</p>
                )}
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={onClose}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <p className="modal-desc">{project.description}</p>

            {project.facts?.length > 0 && (
              <ul className="modal-facts">
                {project.facts.map(fact => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            )}

            <div className="modal-tags">
              {(project.stack ?? project.tags).map(tag => (
                <span key={tag} className="tag-chip">
                  {tag}
                </span>
              ))}
            </div>

            {project.cloneCmd && (
              <div className="clone-box">
                <code title={project.cloneCmd}>$ {project.cloneCmd}</code>
                <button type="button" onClick={handleCopyClone}>
                  {copiedClone ? 'Copied' : 'Copy'}
                </button>
              </div>
            )}

            <div className="modal-footer">
              <motion.a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--accent"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_UI}
              >
                Open repository ↗
              </motion.a>

              {project.caseStudyUrl && (
                <motion.a
                  href={project.caseStudyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--ghost"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_UI}
                >
                  CASE_STUDY.md ↗
                </motion.a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
