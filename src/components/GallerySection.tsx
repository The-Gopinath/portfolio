import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImagePlus, Pause, Play, X } from 'lucide-react';
import { PORTFOLIO_DATA, type GalleryItem } from '../data/portfolio';
import { EASE_REFINED, Reveal } from './MotionPrimitives';
import { SectionHeader } from './SectionHeader';

/**
 * Harmonious alternating editorial frame widths sharing one crisp horizontal height rail.
 * Total single-group width on desktop exceeds 2,100px for seamless looping on ultrawide displays.
 */
const FRAME_WIDTH_CLASSES = [
  'w-[235px] sm:w-[295px] lg:w-[330px]', // portrait-square (Datasprint)
  'w-[340px] sm:w-[450px] lg:w-[515px]', // natural 4:3 wide landscape (SIH 26')
  'w-[230px] sm:w-[285px] lg:w-[320px]', // portrait-square (websphere)
  'w-[335px] sm:w-[440px] lg:w-[500px]', // natural 4:3 wide landscape (SIH 25')
  'w-[240px] sm:w-[300px] lg:w-[335px]', // portrait-square (vibrance 25')
  'w-[250px] sm:w-[315px] lg:w-[355px]', // near-square (v-vortex)
] as const;

interface GalleryTileProps {
  item: GalleryItem;
  widthClass: string;
  isClone: boolean;
  hasError: boolean;
  onError: () => void;
  onOpen: (buttonEl: HTMLButtonElement) => void;
}

function GalleryTile({
  item,
  widthClass,
  isClone,
  hasError,
  onError,
  onOpen,
}: GalleryTileProps) {
  return (
    <button
      type="button"
      tabIndex={isClone ? -1 : 0}
      onClick={(event) => onOpen(event.currentTarget)}
      aria-label={isClone ? undefined : `View photo: ${item.label}`}
      className={`gallery-tile group relative block h-[270px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-line bg-surface text-left shadow-[var(--shadow-card)] ring-1 ring-inset ring-black/5 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-offset-2 sm:h-[330px] lg:h-[380px] dark:ring-white/5 ${widthClass}`}
    >
      {hasError ? (
        <div className="surface-dots flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-muted/45 via-surface to-muted/75 p-6 text-center transition-colors duration-300 group-hover:from-muted/65">
          <ImagePlus
            className="h-6 w-6 text-ink-muted/70 transition-transform duration-300 group-hover:scale-110"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] text-ink-muted/80">
            public{item.src}
          </span>
        </div>
      ) : (
        <img
          src={item.src}
          alt={isClone ? '' : item.label}
          loading="lazy"
          decoding="async"
          onError={onError}
          style={{ objectPosition: item.objectPosition ?? 'center' }}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
        />
      )}

      {/* Subtle bottom vignette solely for WCAG label contrast over any photo */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/48 via-black/14 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* Single frosted pill label at bottom-left */}
      <span className="absolute bottom-3.5 left-3.5 inline-flex max-w-[calc(100%-1.75rem)] items-center truncate rounded-full border border-white/25 bg-black/55 px-3 py-1 font-mono text-xs font-medium tracking-tight text-white backdrop-blur-md">
        {item.label}
      </span>
    </button>
  );
}

interface GalleryLightboxProps {
  items: readonly GalleryItem[];
  activeIndex: number | null;
  failedIds: Record<string, boolean>;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

function GalleryLightbox({
  items,
  activeIndex,
  failedIds,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onClose, onNavigate]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const isPlaceholder = activeItem ? Boolean(failedIds[activeItem.id]) : false;

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            aria-hidden="true"
          />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:top-6 sm:right-6"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:left-6 sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:right-6 sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <motion.figure
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE_REFINED }}
            className="relative z-10 flex max-h-[85vh] w-full max-w-4xl flex-col items-center gap-4"
          >
            {isPlaceholder ? (
              <div className="flex aspect-[16/10] w-full max-w-2xl flex-col items-center justify-center gap-3 rounded-2xl border border-white/15 bg-zinc-900/90 p-8 text-center">
                <ImagePlus className="h-9 w-9 text-zinc-400" aria-hidden="true" />
                <span className="font-mono text-xs text-zinc-400">
                  public{activeItem.src}
                </span>
              </div>
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.label}
                className="max-h-[75vh] w-auto rounded-2xl border border-white/15 object-contain shadow-2xl"
              />
            )}

            <figcaption className="inline-flex items-center rounded-full border border-white/20 bg-black/55 px-4 py-1.5 font-mono text-xs font-medium text-white backdrop-blur-md">
              {activeItem.label}
            </figcaption>
          </motion.figure>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

interface GallerySectionProps {
  onToast: (message: string) => void;
}

export function GallerySection({ onToast }: GallerySectionProps) {
  const items = PORTFOLIO_DATA.gallery;
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback(
    (index: number, isClone: boolean, buttonEl: HTMLButtonElement) => {
      triggerRef.current = isClone ? null : buttonEl;
      setActiveIndex(index);
    },
    []
  );

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    const trigger = triggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const renderGroup = (isClone: boolean) => (
    <div
      aria-hidden={isClone || undefined}
      className={`gallery-marquee-group flex shrink-0 items-center gap-5 pr-5 ${
        isClone ? 'gallery-marquee-clone' : ''
      }`}
    >
      {items.map((item, index) => (
        <GalleryTile
          key={`${isClone ? 'clone-' : ''}${item.id}`}
          item={item}
          widthClass={FRAME_WIDTH_CLASSES[index % FRAME_WIDTH_CLASSES.length]}
          isClone={isClone}
          hasError={Boolean(failedIds[item.id])}
          onError={() =>
            setFailedIds((prev) => ({
              ...prev,
              [item.id]: true,
            }))
          }
          onOpen={(buttonEl) => handleOpen(index, isClone, buttonEl)}
        />
      ))}
    </div>
  );

  return (
    <section
      id="gallery"
      className="scroll-mt-20 overflow-x-clip border-t border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader
          index="05 / Gallery"
          title="Gallery"
          sectionId="gallery"
          onToast={onToast}
        />

        <div className="mb-6 flex items-center justify-end">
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
        </div>
      </div>

      {/* Full-bleed edge-to-edge editorial filmstrip */}
      <Reveal>
        <div
          className={`gallery-marquee-viewport py-2 ${
            isPaused || activeIndex !== null ? 'gallery-marquee-paused' : ''
          }`}
        >
          <div className="gallery-marquee-track">
            {renderGroup(false)}
            {renderGroup(true)}
          </div>
        </div>
      </Reveal>

      <GalleryLightbox
        items={items}
        activeIndex={activeIndex}
        failedIds={failedIds}
        onClose={handleClose}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
