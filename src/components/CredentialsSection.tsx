import { Award, Code, ShieldCheck, Trophy, Users, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA, type AchievementItem } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

function AchievementIcon({ category }: { category: AchievementItem['category'] }) {
  if (category === 'Hackathon') return <Trophy className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />;
  if (category === 'Problem Solving') return <Code className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />;
  return <Users className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />;
}

function getIssuerInitials(issuer: string): string {
  if (/amazon|aws/i.test(issuer)) return 'AWS';
  return 'C++';
}

interface CredentialsSectionProps {
  onToast: (message: string) => void;
}

export function CredentialsSection({ onToast }: CredentialsSectionProps) {
  const { certifications, achievements } = PORTFOLIO_DATA;

  return (
    <section
      id="achievements"
      className="relative scroll-mt-20 overflow-hidden border-t border-line bg-surface/40 py-20 sm:py-24"
    >
      <div
        className="surface-dots pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          index="04 / Recognition"
          title="Certifications & Achievements"
          sectionId="achievements"
          onToast={onToast}
          description="Verified cloud foundations, competitive programming milestones, hackathon finishes, and campus leadership."
        />

        {/* Certifications Ticket Grid */}
        <div className="mb-12">
          <div className="mb-5 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
            <Award className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            Certifications
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {certifications.map((cert, index) => (
              <Reveal key={cert.title} delay={index * 0.05} className="flex">
                <SpotlightCard className="group flex w-full flex-col justify-between rounded-2xl border border-line bg-surface p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-xl border border-line bg-canvas px-2.5 font-mono text-[11px] font-semibold tracking-wider text-ink">
                        {getIssuerInitials(cert.issuer)}
                      </span>
                      {cert.credentialCode ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-secondary">
                          <ShieldCheck className="h-3 w-3 text-accent-text" aria-hidden="true" />
                          {cert.credentialCode}
                        </span>
                      ) : (
                        <ShieldCheck
                          className="mt-1 h-4 w-4 text-ink-muted/60"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <p className="mt-4 font-mono text-[11px] font-medium text-ink-muted">
                      {cert.issuer}
                    </p>
                    <h3 className="mt-1 text-sm font-bold leading-snug text-ink">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="mt-5 border-t border-dashed border-line-strong/80 pt-3.5">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-between text-xs font-medium text-ink-secondary transition-colors group-hover:text-accent-text"
                    >
                      <span>Verify credential</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Achievements Bento with Oversized Editorial Metrics */}
        <div>
          <div className="mb-5 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
            <Trophy className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            Achievements &amp; Leadership
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, index) => {
              const isLead = index === 0;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.04}
                  className={isLead ? 'sm:col-span-2 lg:col-span-2' : ''}
                >
                  <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
                        <AchievementIcon category={item.category} />
                        {item.category}
                      </span>
                      {item.metric ? (
                        <span
                          className={`metric-editorial text-ink tabular-nums ${
                            isLead ? 'text-4xl sm:text-5xl' : 'text-3xl'
                          }`}
                        >
                          {item.metric}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-6">
                      <h3
                        className={`font-bold tracking-tight text-ink ${
                          isLead ? 'text-xl' : 'text-base'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
