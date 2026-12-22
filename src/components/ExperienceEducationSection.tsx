import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

interface ExperienceEducationSectionProps {
  onToast: (message: string) => void;
}

export function ExperienceEducationSection({ onToast }: ExperienceEducationSectionProps) {
  const { experience, education } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden border-t border-line bg-surface/40 py-20 sm:py-24"
    >
      <div
        className="surface-dots pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          index="02 / Background"
          title="Experience & Education"
          sectionId="experience"
          onToast={onToast}
          description="Industry internship in full-stack MERN development paired with a Computer Science degree specializing in AI & Robotics."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Experience Column with Engineered Timeline Spine */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
              <Briefcase className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Industry Experience
            </div>

            <div className="relative pl-6 sm:pl-8">
              <span
                className="pointer-events-none absolute top-2 bottom-2 left-[7px] w-px bg-line-strong sm:left-[9px]"
                aria-hidden="true"
              />

              {experience.map((item) => (
                <Reveal key={item.company} className="relative">
                  <span
                    className="absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-accent bg-surface sm:-left-[28px]"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>

                  <SpotlightCard className="rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[var(--shadow-card-hover)] sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line/80 pb-5">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas font-display text-sm font-bold tracking-tight text-ink">
                          CS
                        </div>
                        <div>
                          <h3 className="text-lg font-bold tracking-tight text-ink">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-semibold text-accent-text">
                            {item.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1 sm:items-end">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary tabular-nums">
                          <Calendar className="h-3 w-3 text-ink-muted" aria-hidden="true" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                      {item.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted/60"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-line/80 pt-4">
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-canvas px-2.5 py-0.5 font-mono text-[11px] text-ink-secondary"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education Column with Oversized Editorial CGPA Metric */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
              <GraduationCap className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              Education
            </div>

            <Reveal delay={0.08}>
              <SpotlightCard className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:shadow-[var(--shadow-card-hover)] sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-canvas font-display text-xs font-bold tracking-wider text-ink">
                      VIT
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-secondary tabular-nums">
                      {education.period}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-ink">
                    {education.institution}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-ink-muted">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {education.location}
                  </p>

                  <div className="mt-5 border-t border-line/80 pt-4">
                    <p className="text-sm font-medium leading-snug text-ink">
                      {education.degree}
                    </p>
                    <p className="mt-1 text-sm text-ink-muted">{education.specialization}</p>
                  </div>
                </div>

                {/* Oversized Editorial CGPA Focal Meter */}
                <div className="mt-6 rounded-xl border border-line bg-canvas/85 p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                      Cumulative GPA
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span className="metric-editorial text-4xl text-ink tabular-nums">
                        {education.cgpa}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">/ 10</span>
                    </div>
                  </div>
                  <div
                    className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted"
                    aria-hidden="true"
                  >
                    <div
                      className="h-full rounded-full bg-ink transition-all duration-500"
                      style={{ width: `${(parseFloat(education.cgpa) / 10) * 100}%` }}
                    />
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
