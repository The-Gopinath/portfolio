import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cloud, Cpu, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { EASE_REFINED } from './MotionPrimitives';
import { ProjectSchematic } from './ProjectSchematics';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES = ['All', 'Full Stack', 'Cloud / Serverless', 'AI / RAG'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

function CategoryIcon({ category }: { category: ProjectItem['category'] }) {
  if (category === 'Cloud / Serverless') return <Cloud className="h-3.5 w-3.5" aria-hidden="true" />;
  if (category === 'AI / RAG') return <Cpu className="h-3.5 w-3.5" aria-hidden="true" />;
  return <Layers className="h-3.5 w-3.5" aria-hidden="true" />;
}

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem, triggerEl?: HTMLButtonElement | null) => void;
  onToast: (message: string) => void;
}

export function ProjectsSection({ onOpenProject, onToast }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((project) => project.category === selectedCategory);

  const isAsymmetricAll = selectedCategory === 'All' && filteredProjects.length === 3;

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          index="01 / Selected Work"
          title="Featured Projects"
          sectionId="projects"
          onToast={onToast}
          description="Production-minded builds spanning real-time WebSockets, serverless AWS pipelines, and retrieval-augmented generation."
        />

        <div
          className="mb-8 flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter projects by domain"
        >
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[36px] cursor-pointer rounded-full border px-4 py-1.5 font-mono text-[11px] font-medium transition-all duration-150 active:scale-[0.97] ${isSelected
                  ? 'border-primary bg-primary text-primary-fg shadow-xs'
                  : 'border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink'
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isHeroFeature = isAsymmetricAll && index === 0;
            const displayIndex = String(
              PORTFOLIO_DATA.projects.findIndex((p) => p.id === project.id) + 1
            ).padStart(2, '0');

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: index * 0.05, ease: EASE_REFINED }}
                className={isHeroFeature ? 'lg:col-span-2' : 'flex'}
              >
                <SpotlightCard
                  className={`group flex w-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)] sm:p-6 ${isHeroFeature ? 'lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-7' : ''
                    }`}
                >
                  {/* Bespoke architecture schematic visual */}
                  <div className={isHeroFeature ? 'order-2 mb-5 lg:col-span-6 lg:mb-0' : 'mb-5'}>
                    <ProjectSchematic projectId={project.id} />
                  </div>

                  {/* Editorial project metadata & CTA */}
                  <div
                    className={`flex flex-col justify-between ${isHeroFeature ? 'order-1 lg:col-span-6' : 'flex-1'
                      }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary">
                          <span className="text-accent-text">
                            <CategoryIcon category={project.category} />
                          </span>
                          {project.category}
                        </span>
                        <span className="section-index-serif text-xl text-ink-muted/45 tabular-nums">
                          {displayIndex}
                        </span>
                      </div>

                      <h3
                        className={`mt-4 font-bold leading-snug tracking-[-0.02em] text-ink ${isHeroFeature ? 'text-xl sm:text-2xl' : 'text-lg'
                          }`}
                      >
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {project.tagline}
                      </p>

                      <div className="mt-5 flex items-baseline gap-3 border-l-2 border-accent pl-3.5">
                        <span className="metric-editorial text-2xl text-ink tabular-nums sm:text-3xl">
                          {project.impactMetric}
                        </span>
                        <span className="text-xs leading-snug text-ink-muted">
                          {project.impactLabel}
                        </span>
                      </div>

                      <ul
                        className="mt-5 flex flex-wrap gap-1.5"
                        aria-label={`${project.shortTitle} technologies`}
                      >
                        {project.techStack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-line/80 pt-4">
                      <button
                        type="button"
                        onClick={(event) => onOpenProject(project, event.currentTarget)}
                        className="inline-flex w-full cursor-pointer items-center justify-between rounded-lg py-1 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent-text focus-visible:outline-offset-4 active:scale-[0.99]"
                      >
                        <span>View architecture &amp; details</span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-canvas transition-all duration-200 group-hover:border-accent group-hover:bg-accent-subtle group-hover:text-accent-text">
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
