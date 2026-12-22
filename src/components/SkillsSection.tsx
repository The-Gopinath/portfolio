import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Pause, Play } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EASE_REFINED, Reveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

interface MarqueeSkill {
  name: string;
  category: string;
  dotClass: string;
}

function getCategoryDotClass(category: string): string {
  if (category === 'Languages') return 'bg-zinc-900 dark:bg-zinc-100';
  if (category === 'Full Stack Web') return 'bg-zinc-500 dark:bg-zinc-300';
  if (category === 'AI Frameworks') return 'bg-zinc-700 dark:bg-zinc-200';
  return 'bg-zinc-400 dark:bg-zinc-500';
}

interface MarqueeRowProps {
  items: MarqueeSkill[];
  direction: 'left' | 'right';
  label: string;
}

function MarqueeRow({ items, direction, label }: MarqueeRowProps) {
  const trackClass =
    direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  const renderGroup = (isClone: boolean) => (
    <ul
      aria-hidden={isClone || undefined}
      aria-label={isClone ? undefined : label}
      className={`marquee-group flex shrink-0 items-center gap-3 pr-3 ${
        isClone ? 'marquee-clone' : ''
      }`}
    >
      {items.map((skill) => (
        <li key={`${isClone ? 'clone-' : ''}${skill.category}-${skill.name}`}>
          <span
            className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-[13px] font-medium whitespace-nowrap text-ink-secondary shadow-[var(--shadow-card)] transition-all duration-150 hover:-translate-y-0.5 hover:border-line-strong hover:text-ink hover:shadow-[var(--shadow-card-hover)]"
            title={skill.category}
          >
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-150 group-hover:scale-125 ${skill.dotClass}`}
              aria-hidden="true"
            />
            <span>{skill.name}</span>
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee-viewport py-1">
      <div className={`marquee-track ${trackClass}`}>
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

interface SkillsSectionProps {
  onToast: (message: string) => void;
}

export function SkillsSection({ onToast }: SkillsSectionProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [showAllList, setShowAllList] = useState(false);

  const { rowOne, rowTwo, totalSkills } = useMemo(() => {
    const groups = PORTFOLIO_DATA.skillGroups;
    const flatten = (categories: string[]): MarqueeSkill[] =>
      groups
        .filter((group) => categories.includes(group.category))
        .flatMap((group) =>
          group.items.map((name) => ({
            name,
            category: group.category,
            dotClass: getCategoryDotClass(group.category),
          }))
        );

    const first = flatten(['Languages', 'Full Stack Web']);
    const second = flatten(['Cloud, DevOps & Tools', 'AI Frameworks']);

    return {
      rowOne: first,
      rowTwo: second,
      totalSkills: first.length + second.length,
    };
  }, []);

  return (
    <section id="skills" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          index="03 / Toolkit"
          title="Technical Skills"
          sectionId="skills"
          onToast={onToast}
          description="Languages, full-stack frameworks, cloud infrastructure, and AI tools used across coursework, internships, and shipped projects."
        />

        <Reveal>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-ink-muted">
              {PORTFOLIO_DATA.skillGroups.map((group) => (
                <span key={group.category} className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${getCategoryDotClass(group.category)}`}
                    aria-hidden="true"
                  />
                  {group.category}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-pressed={isPaused}
                onClick={() => setIsPaused((prev) => !prev)}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              >
                {isPaused ? (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>

              <button
                type="button"
                aria-expanded={showAllList}
                aria-controls="skills-static-list"
                onClick={() => setShowAllList((prev) => !prev)}
                className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
              >
                <span>{showAllList ? 'Hide list' : `View all (${totalSkills})`}</span>
                {showAllList ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div
            className={`surface-dots relative space-y-3.5 overflow-hidden rounded-2xl border border-line-strong/65 bg-surface/80 py-7 shadow-[var(--shadow-card)] ${
              isPaused ? 'marquee-paused' : ''
            }`}
          >
            <MarqueeRow
              items={rowOne}
              direction="left"
              label="Languages and Full Stack skills"
            />
            <MarqueeRow
              items={rowTwo}
              direction="right"
              label="Cloud, DevOps, Tools and AI skills"
            />
          </div>

          <p className="mt-3 text-center font-mono text-[11px] text-ink-muted sm:text-left">
            Hover any skill to pause · toggle View all for a categorized static list
          </p>
        </Reveal>

        <AnimatePresence initial={false}>
          {showAllList ? (
            <motion.div
              id="skills-static-list"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE_REFINED }}
              className="overflow-hidden"
            >
              <dl className="mt-6 divide-y divide-line border-t border-b border-line">
                {PORTFOLIO_DATA.skillGroups.map((group) => (
                  <div
                    key={group.category}
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <dt className="flex items-center gap-2 sm:w-56 sm:shrink-0">
                      <span
                        className={`h-2 w-2 rounded-full ${getCategoryDotClass(group.category)}`}
                        aria-hidden="true"
                      />
                      <span className="font-display text-sm font-semibold text-ink">
                        {group.category}
                      </span>
                    </dt>
                    <dd className="flex flex-wrap gap-2 sm:flex-1">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
                        >
                          {skill}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
