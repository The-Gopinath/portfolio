import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Cloud,
  Copy,
  Cpu,
  Download,
  Image as ImageIcon,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolio';
import { EASE_REFINED } from './MotionPrimitives';

interface CommandAction {
  id: string;
  group: 'Navigation' | 'Project Case Studies' | 'Quick Actions';
  label: string;
  subtitle?: string;
  keywords: string;
  icon: ReactNode;
  onSelect: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenProject: (project: ProjectItem) => void;
  onCopyEmail: () => void;
}

function ProjectIcon({ category }: { category: ProjectItem['category'] }) {
  if (category === 'Cloud / Serverless') return <Cloud className="h-4 w-4" aria-hidden="true" />;
  if (category === 'AI / RAG') return <Cpu className="h-4 w-4" aria-hidden="true" />;
  return <Layers className="h-4 w-4" aria-hidden="true" />;
}

export function CommandPalette({
  isOpen,
  onClose,
  isDark,
  onToggleTheme,
  onOpenProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const goTo = (id: string) => {
      onClose();
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    };

    const navActions: CommandAction[] = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Featured Projects',
        subtitle: 'Jump to #projects',
        keywords: 'projects work portfolio showcase',
        icon: <Layers className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => goTo('projects'),
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Experience & Education',
        subtitle: 'Celcom Solutions & VIT Chennai',
        keywords: 'experience internship celcom education vit cgpa',
        icon: <Briefcase className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => goTo('experience'),
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Technical Skills',
        subtitle: 'Languages, MERN, AWS, LangChain',
        keywords: 'skills tech stack languages react node aws python',
        icon: <Wrench className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => goTo('skills'),
      },
      {
        id: 'nav-credentials',
        group: 'Navigation',
        label: 'Certifications & Achievements',
        subtitle: 'AWS CLF-C02, Hackathons, LeetCode',
        keywords: 'certifications aws achievements leetcode hackerrank hackathon',
        icon: <Award className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => goTo('achievements'),
      },
      {
        id: 'nav-gallery',
        group: 'Navigation',
        label: 'Gallery',
        subtitle: 'Hackathon & volunteering photos',
        keywords: 'gallery photos images hackathon volunteering',
        icon: <ImageIcon className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => goTo('gallery'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact',
        subtitle: 'Email, phone & profiles',
        keywords: 'contact email phone linkedin github leetcode',
        icon: <Mail className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => goTo('contact'),
      },
    ];

    const projectActions: CommandAction[] = PORTFOLIO_DATA.projects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Project Case Studies',
      label: project.shortTitle,
      subtitle: `${project.category} · Open architecture drawer`,
      keywords: `${project.title} ${project.category} ${project.techStack.join(' ')}`,
      icon: <ProjectIcon category={project.category} />,
      onSelect: () => {
        onClose();
        onOpenProject(project);
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: 'action-copy-email',
        group: 'Quick Actions',
        label: 'Copy email address',
        subtitle: PORTFOLIO_DATA.profile.email,
        keywords: 'copy email mail contact clipboard',
        icon: <Copy className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'action-resume',
        group: 'Quick Actions',
        label: 'Download resume (PDF)',
        subtitle: 'Gopinath_S_Resume.pdf',
        keywords: 'resume cv pdf download',
        icon: <Download className="h-4 w-4" aria-hidden="true" />,
        onSelect: () => {
          const link = document.createElement('a');
          link.href = PORTFOLIO_DATA.profile.resumeUrl;
          link.download = 'Gopinath_S_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: 'action-theme',
        group: 'Quick Actions',
        label: isDark ? 'Switch to light mode' : 'Switch to dark mode',
        subtitle: 'Toggle color theme',
        keywords: 'theme dark light mode appearance',
        icon: isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4" aria-hidden="true" />
        ),
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    return [...navActions, ...projectActions, ...quickActions];
  }, [isDark, onClose, onCopyEmail, onOpenProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(q) ||
        (action.subtitle?.toLowerCase().includes(q) ?? false) ||
        action.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const grouped = useMemo(() => {
    const order: CommandAction['group'][] = [
      'Navigation',
      'Project Case Studies',
      'Quick Actions',
    ];
    return order
      .map((group) => ({
        group,
        items: filtered.filter((item) => item.group === group),
      }))
      .filter((section) => section.items.length > 0);
  }, [filtered]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIndex(0);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (filtered.length === 0) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        filtered[activeIndex]?.onSelect();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-cmd-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  let runningIndex = 0;

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick jump command menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_REFINED }}
            className="relative z-10 flex max-h-[70vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command menu"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              ref={listRef}
              className="flex-1 overflow-y-auto px-2 py-2"
              role="listbox"
              aria-label="Available actions"
            >
              {grouped.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-ink-muted">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                grouped.map((section) => (
                  <div key={section.group} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10px] font-medium tracking-wider text-ink-muted uppercase">
                      {section.group}
                    </p>
                    {section.items.map((item) => {
                      const idx = runningIndex++;
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          data-cmd-index={idx}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${isActive
                            ? 'bg-accent-subtle text-ink'
                            : 'text-ink-secondary hover:bg-muted/60'
                            }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${isActive
                                ? 'border-accent/30 bg-surface text-accent-text'
                                : 'border-line bg-canvas text-ink-muted'
                                }`}
                            >
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-ink">
                                {item.label}
                              </p>
                              {item.subtitle ? (
                                <p className="truncate text-xs text-ink-muted">
                                  {item.subtitle}
                                </p>
                              ) : null}
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition-all ${isActive
                              ? 'translate-x-0 text-accent-text opacity-100'
                              : '-translate-x-1 opacity-0'
                              }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-canvas/70 px-4 py-2 font-mono text-[11px] text-ink-muted">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
              </div>
              <span>esc close</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
