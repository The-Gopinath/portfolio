import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { EASE_REFINED } from './MotionPrimitives';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            ref={dialogRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: EASE_REFINED }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-line bg-surface shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
              <div>
                <p className="font-mono text-xs font-medium tracking-wider text-accent-text uppercase">
                  {project.category} · Case Study
                </p>
                <h2
                  id="project-drawer-title"
                  className="mt-1 text-xl font-bold tracking-tight text-ink sm:text-2xl"
                >
                  {project.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line bg-canvas text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
              <div>
                <p className="text-base leading-relaxed text-ink-secondary">
                  {project.tagline}
                </p>
                <div className="mt-4 inline-flex items-baseline gap-2.5 rounded-xl border border-line bg-muted/50 px-4 py-2.5">
                  <span className="font-display text-2xl font-bold text-ink tabular-nums">
                    {project.impactMetric}
                  </span>
                  <span className="text-sm text-ink-muted">{project.impactLabel}</span>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                  System Architecture
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {project.architectureSummary}
                </p>

                <ol className="mt-4 space-y-2" aria-label="Architecture data flow">
                  {project.architectureFlow.map((step, index) => (
                    <li key={step.label} className="flex flex-col items-center">
                      <div className="flex w-full items-start gap-3.5 rounded-xl border border-line bg-canvas p-3.5">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent-subtle font-mono text-xs font-semibold text-accent-text tabular-nums">
                          {index + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold text-ink">
                            {step.label}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                            {step.detail}
                          </p>
                        </div>
                      </div>
                      {index < project.architectureFlow.length - 1 ? (
                        <ArrowDown
                          className="my-1 h-3.5 w-3.5 text-ink-muted/70"
                          aria-hidden="true"
                        />
                      ) : null}
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                  Engineering Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.keyHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                  Implementation Summary
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-secondary marker:text-ink-muted">
                  {project.featuredBullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-medium tracking-wider text-ink-muted uppercase">
                  Tech Stack
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas/80 px-6 py-4">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-fg transition-opacity hover:opacity-90"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  Source Code
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-line-strong"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={onClose}
                className="ml-auto cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                Close
              </button>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
