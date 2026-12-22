import { useEffect, useRef, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { EASE_REFINED } from './MotionPrimitives';
import profilePhoto from '../assets/profile.png';

function SocialIcon({ id }: { id: string }) {
  if (id === 'linkedin') return <Linkedin className="h-4 w-4" aria-hidden="true" />;
  if (id === 'github') return <Github className="h-4 w-4" aria-hidden="true" />;
  return <Terminal className="h-4 w-4" aria-hidden="true" />;
}

export function Hero() {
  const { profile, quickStats, socials } = PORTFOLIO_DATA;
  const heroSocials = socials.filter((s) => s.id !== 'hackerrank');

  // Dual-inertia monochrome grid spotlight refs (zero React re-renders!)
  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerTarget = useRef({ x: 0, y: 0, active: false });
  const pointerCurrent = useRef({ x: 0, y: 0 });
  const ambientCurrent = useRef({ x: 0, y: 0 });
  const spotRadius = useRef(260);
  const lastCell = useRef({ x: -1, y: -1 });
  const rafRef = useRef<number | null>(null);

  // Subtle 3D tilt spring for portrait card
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springRotateX = useSpring(tiltX, { stiffness: 260, damping: 24 });
  const springRotateY = useSpring(tiltY, { stiffness: 260, damping: 24 });

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) return;

    const GRID_SIZE = 48;

    const step = () => {
      const dx = pointerTarget.current.x - pointerCurrent.current.x;
      const dy = pointerTarget.current.y - pointerCurrent.current.y;
      const adx = pointerTarget.current.x - ambientCurrent.current.x;
      const ady = pointerTarget.current.y - ambientCurrent.current.y;

      // Snappy crisp spotlight for grid lines & dots
      pointerCurrent.current.x += dx * 0.18;
      pointerCurrent.current.y += dy * 0.18;

      // Silky trailing inertia for soft diffused ambient grey aura
      ambientCurrent.current.x += adx * 0.075;
      ambientCurrent.current.y += ady * 0.075;

      // Subtle velocity-responsive radius expansion (255px rest → up to 340px fast sweep)
      const speed = Math.hypot(dx, dy);
      const targetRadius = Math.min(340, 255 + speed * 1.45);
      spotRadius.current += (targetRadius - spotRadius.current) * 0.12;

      section.style.setProperty('--mx', `${pointerCurrent.current.x.toFixed(1)}px`);
      section.style.setProperty('--my', `${pointerCurrent.current.y.toFixed(1)}px`);
      section.style.setProperty('--gx', `${ambientCurrent.current.x.toFixed(1)}px`);
      section.style.setProperty('--gy', `${ambientCurrent.current.y.toFixed(1)}px`);
      section.style.setProperty('--spot-r', `${spotRadius.current.toFixed(0)}px`);

      const stillMoving =
        Math.abs(dx) > 0.35 ||
        Math.abs(dy) > 0.35 ||
        Math.abs(adx) > 0.5 ||
        Math.abs(ady) > 0.5 ||
        Math.abs(spotRadius.current - 255) > 1.5;

      if (stillMoving || pointerTarget.current.active) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(step);
      }
    };

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (!pointerTarget.current.active) {
        pointerCurrent.current.x = x;
        pointerCurrent.current.y = y;
        ambientCurrent.current.x = x;
        ambientCurrent.current.y = y;
      }

      pointerTarget.current.x = x;
      pointerTarget.current.y = y;
      pointerTarget.current.active = true;

      // Snap active architectural tile to the 48px grid cell only when cell changes
      const cellX = Math.floor(x / GRID_SIZE) * GRID_SIZE;
      const cellY = Math.floor(y / GRID_SIZE) * GRID_SIZE;
      if (cellX !== lastCell.current.x || cellY !== lastCell.current.y) {
        lastCell.current.x = cellX;
        lastCell.current.y = cellY;
        section.style.setProperty('--cx', `${cellX}px`);
        section.style.setProperty('--cy', `${cellY}px`);
      }

      section.style.setProperty('--spot-opacity', '1');
      startLoop();
    };

    const handlePointerLeave = () => {
      pointerTarget.current.active = false;
      section.style.setProperty('--spot-opacity', '0');
    };

    section.addEventListener('pointermove', handlePointerMove, { passive: true });
    section.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleBadgeMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(-py * 12);
    tiltY.set(px * 12);
  };

  const handleBadgeLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-hidden border-b border-line"
    >
      {/* Layer 1: Subtle static architectural grid + intersection dots */}
      <div
        className="hero-grid-base pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      {/* Layer 2: Trailing soft monochrome grey ambient glow */}
      <div
        className="hero-ambient-glow pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      {/* Layer 3: Snapped active 48x48 architectural grid cell highlight */}
      <div
        className="hero-grid-cell pointer-events-none absolute top-0 left-0"
        aria-hidden="true"
      />
      {/* Layer 4: Illuminated graphite/silver grid lines + dots inside velocity-responsive mask */}
      <div
        className="hero-grid-spotlight pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20">
        <div className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_REFINED }}
              className="mb-5 flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.05, ease: EASE_REFINED }}
              className="hero-wordmark text-ink"
            >
              {profile.name}
              <span className="ml-[0.04em] inline-block text-[0.86em] text-accent">.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: EASE_REFINED }}
              className="mt-5 max-w-2xl font-display text-xl font-medium leading-[1.32] tracking-[-0.018em] text-ink-secondary sm:text-2xl md:text-[1.72rem]"
            >
              Engineering{' '}
              <span className="font-semibold text-accent-text">
                full-stack, cloud &amp; AI systems
              </span>{' '}
              built for reliability, speed, and real-world scale.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_REFINED }}
              className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted"
            >
              {profile.subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_REFINED }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-fg shadow-xs transition-all duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.resumeUrl}
                download="Gopinath_S_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-line-strong bg-surface/90 px-5 py-2.5 text-sm font-medium text-ink backdrop-blur-xs transition-all duration-150 hover:border-accent hover:bg-muted/60 active:scale-[0.98]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE_REFINED }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {heroSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-accent-text"
                >
                  <SocialIcon id={social.id} />
                  <span>{social.label}</span>
                </a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.48, delay: 0.14, ease: EASE_REFINED }}
            className="shrink-0 [perspective:800px]"
          >
            <motion.div
              onPointerMove={handleBadgeMove}
              onPointerLeave={handleBadgeLeave}
              style={{
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: 'preserve-3d',
              }}
              className="relative h-28 w-28 overflow-hidden rounded-2xl border border-line-strong/80 bg-surface/95 shadow-[var(--shadow-card)] backdrop-blur-xs transition-shadow duration-200 hover:shadow-[var(--shadow-card-hover)] sm:h-32 sm:w-32 md:h-44 md:w-44"
            >
              <img
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                width={176}
                height={176}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_18%]"
              />
              <span
                className="absolute right-2.5 bottom-2.5 h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-surface"
                aria-hidden="true"
              />
            </motion.div>
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: EASE_REFINED }}
          className="mt-14 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:grid-cols-4 sm:gap-6"
        >
          {quickStats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-xs leading-snug text-ink-muted sm:text-[13px]">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-2xl font-bold tracking-tight text-ink tabular-nums sm:text-3xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
