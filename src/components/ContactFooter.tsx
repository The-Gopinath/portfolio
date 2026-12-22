import { useState } from 'react';
import {
  ArrowUp,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { Reveal } from './MotionPrimitives';

function SocialIcon({ id }: { id: string }) {
  if (id === 'linkedin') return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  if (id === 'github') return <Github className="h-4 w-4" aria-hidden="true" />;
  if (id === 'hackerrank') return <Code2 className="h-4 w-4" aria-hidden="true" />;
  return <Terminal className="h-4 w-4" aria-hidden="true" />;
}

interface ContactFooterProps {
  onCopyEmail: () => Promise<void>;
}

export function ContactFooter({ onCopyEmail }: ContactFooterProps) {
  const { profile, socials } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-line bg-canvas pt-20 pb-10 sm:pt-24"
    >
      {/* Rising monochrome architectural grid echoing the Hero */}
      <div
        className="footer-grid pointer-events-none absolute inset-0 opacity-65"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-10 border-b border-line pb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-3">
                <span
                  className="section-index-serif select-none text-3xl text-ink-muted/35"
                  aria-hidden="true"
                >
                  06
                </span>
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-text uppercase">
                  Contact
                </p>
              </div>

              <h2 className="footer-masthead mt-3 text-ink">
                Let&apos;s connect
                <span className="ml-[0.03em] inline-block text-[0.86em] text-accent">.</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Open to software engineering, full-stack, and cloud internships or 2027 graduate
                roles. Reach out directly by email or phone.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-fg shadow-xs transition-all hover:opacity-90 active:scale-[0.98]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {profile.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-line-strong bg-surface/90 px-4 py-2.5 text-sm font-medium text-ink backdrop-blur-xs transition-all hover:border-ink-secondary hover:bg-muted/60 active:scale-[0.98]"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4">
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2 font-mono text-sm text-ink-secondary transition-colors hover:text-accent-text"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{profile.phone}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 md:items-end">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                Elsewhere
              </p>
              <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap md:max-w-xs md:justify-end">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface/90 px-3.5 py-2 text-sm font-medium text-ink-secondary backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-line-strong hover:text-ink hover:shadow-xs sm:w-auto"
                    >
                      <SocialIcon id={social.id} />
                      <span>{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-ink-muted">
            © {new Date().getFullYear()} {profile.name} · {profile.location}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink-muted backdrop-blur-xs transition-colors hover:border-line-strong hover:text-ink"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
