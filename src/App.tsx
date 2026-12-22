import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { CredentialsSection } from './components/CredentialsSection';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollChrome } from './components/ScrollChrome';
import { SkillsSection } from './components/SkillsSection';
import { Toast, type ToastState } from './components/Toast';
import { PORTFOLIO_DATA, type ProjectItem } from './data/portfolio';

const THEME_STORAGE_KEY = 'portfolio-theme';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const projectTriggerRef = useRef<HTMLButtonElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, [isDark]);

  // Global Ctrl+K / Cmd+K quick-jump shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setActiveProject(null);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = PORTFOLIO_DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = email;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    showToast(`Copied ${email}`);
  }, [showToast]);

  const handleOpenProject = useCallback(
    (project: ProjectItem, triggerEl?: HTMLButtonElement | null) => {
      projectTriggerRef.current = triggerEl ?? null;
      setActiveProject(project);
    },
    []
  );

  const handleCloseProject = useCallback(() => {
    setActiveProject(null);
    const trigger = projectTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-canvas text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-fg focus:shadow-lg"
        >
          Skip to main content
        </a>

        <ScrollChrome />

        <Navbar
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onOpenCommandPalette={() => {
            setActiveProject(null);
            setCommandOpen(true);
          }}
        />

        <main id="main-content">
          <Hero />
          <ProjectsSection onOpenProject={handleOpenProject} onToast={showToast} />
          <ExperienceEducationSection onToast={showToast} />
          <SkillsSection onToast={showToast} />
          <CredentialsSection onToast={showToast} />
          <GallerySection onToast={showToast} />
        </main>

        <ContactFooter onCopyEmail={handleCopyEmail} />

        <ProjectDrawer project={activeProject} onClose={handleCloseProject} />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onOpenProject={(project) => handleOpenProject(project, null)}
          onCopyEmail={() => void handleCopyEmail()}
        />

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
