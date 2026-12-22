import { Link2 } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface SectionHeaderProps {
  index: string;
  title: string;
  sectionId?: string;
  description?: string;
  onToast?: (message: string) => void;
}

export function SectionHeader({
  index,
  title,
  sectionId,
  description,
  onToast,
}: SectionHeaderProps) {
  const [rawNum, rawLabel] = index.split('/').map((part) => part.trim());

  const handleCopyLink = async () => {
    if (!sectionId) return;
    const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
    try {
      await navigator.clipboard.writeText(url);
      window.history.replaceState(null, '', `#${sectionId}`);
      onToast?.(`Link to #${sectionId} copied`);
    } catch {
      window.history.replaceState(null, '', `#${sectionId}`);
      onToast?.(`Jumped to #${sectionId}`);
    }
  };

  return (
    <Reveal className="relative mb-12 flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      {/* Subtle cobalt anchor tick along the hairline rule */}
      <span
        className="pointer-events-none absolute -bottom-px left-0 h-[2px] w-14 bg-accent"
        aria-hidden="true"
      />

      <div className="flex items-end gap-4 sm:gap-5">
        <span
          className="section-index-serif select-none text-4xl text-ink-muted/35 sm:text-5xl"
          aria-hidden="true"
        >
          {rawNum}
        </span>

        <div>
          {rawLabel ? (
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-text uppercase">
              {rawLabel}
            </p>
          ) : null}

          <div className="group mt-1 flex items-center gap-2.5">
            <h2 className="text-2xl font-bold tracking-[-0.025em] text-ink sm:text-3xl">
              {title}
            </h2>
            {sectionId ? (
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label={`Copy direct link to ${title} section`}
                title={`Copy link to #${sectionId}`}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-transparent text-ink-muted opacity-70 transition-all duration-150 hover:border-line hover:bg-surface hover:text-accent-text hover:opacity-100 focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {description ? (
        <p className="max-w-md text-sm leading-relaxed text-ink-muted">{description}</p>
      ) : null}
    </Reveal>
  );
}
