import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { EASE_REFINED } from './MotionPrimitives';

export function ScrollChrome() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* GPU-composited top hairline scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-accent"
      />

      {/* Subtle floating Back to Top button */}
      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.2, ease: EASE_REFINED }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            className="fixed right-5 bottom-5 z-40 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-surface/90 text-ink shadow-md backdrop-blur-md transition-colors duration-150 hover:border-accent hover:text-accent-text active:scale-95 sm:right-6 sm:bottom-6"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
