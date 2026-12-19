import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
} from 'lucide-react';
import { CodeSandbox } from './components/CodeSandbox';
import { HomeView } from './components/HomeView';
import { LessonPane } from './components/LessonPane';
import { QuickJumpModal } from './components/QuickJumpModal';
import { Sidebar } from './components/Sidebar';
import { WelcomeIntro } from './components/WelcomeIntro';
import { LESSON_BY_ID, LESSONS } from './data/lessons';
import { useProgress } from './hooks/useProgress';
import { useTheme } from './hooks/useTheme';

function getInitialLessonIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#/, '').trim();
  return LESSON_BY_ID.has(hash) ? hash : null;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    progress,
    toggleCompleted,
    setLastLessonId,
    saveCode,
    clearSavedCode,
  } = useProgress();

  const [activeLessonId, setActiveLessonId] = useState<string | null>(
    getInitialLessonIdFromHash
  );
  // Show the 2-page welcome intro when opening HomeView directly (skip on direct lesson hash links)
  const [introState, setIntroState] = useState<'showing' | 'revealing' | 'done'>(
    () => (getInitialLessonIdFromHash() === null ? 'showing' : 'done')
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const mainScrollRef = useRef<HTMLElement>(null);

  const completedSet = useMemo(
    () => new Set(progress.completedIds),
    [progress.completedIds]
  );

  const activeLesson = activeLessonId ? LESSON_BY_ID.get(activeLessonId) ?? null : null;

  const currentCode = activeLesson
    ? progress.savedCode[activeLesson.id] ?? activeLesson.starterCode
    : '';
  const isCodeModified = activeLesson
    ? currentCode !== activeLesson.starterCode
    : false;

  const selectLesson = useCallback(
    (lessonId: string) => {
      if (!LESSON_BY_ID.has(lessonId)) return;
      setActiveLessonId(lessonId);
      setLastLessonId(lessonId);
      if (window.location.hash !== `#${lessonId}`) {
        window.history.replaceState(null, '', `#${lessonId}`);
      }
    },
    [setLastLessonId]
  );

  const goHome = useCallback(() => {
    setActiveLessonId(null);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const startIntroExit = useCallback(() => {
    setIntroState((prev) => (prev === 'showing' ? 'revealing' : prev));
  }, []);

  const dismissIntro = useCallback(() => {
    setIntroState('done');
  }, []);

  // Ensure mobile stacked view and window always reset to top when switching lessons
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeLessonId]);

  // Global keyboard shortcuts: Ctrl/Cmd+K for quick jump, Escape to close modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setJumpOpen((open) => !open);
      } else if (e.key === 'Escape') {
        setJumpOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Sync browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setActiveLessonId(getInitialLessonIdFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      {/* Minimal 56px Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-3 sm:px-4">
        <div className="flex items-center gap-2">
          {activeLesson ? (
            <>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open topics menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] md:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setSidebarOpen((open) => !open)}
                aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
                className="hidden h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] md:inline-flex"
              >
                {sidebarOpen ? (
                  <PanelLeftClose className="h-4 w-4" />
                ) : (
                  <PanelLeftOpen className="h-4 w-4" />
                )}
              </button>
            </>
          ) : null}

          <button
            type="button"
            onClick={goHome}
            className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-left transition hover:bg-[var(--surface-subtle)]"
          >
            <svg
              viewBox="0 0 28 28"
              className="h-6 w-6 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            >
              <circle cx="14" cy="14" r="2.2" fill="currentColor" />
              <ellipse
                cx="14"
                cy="14"
                rx="11"
                ry="4.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <ellipse
                cx="14"
                cy="14"
                rx="11"
                ry="4.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                transform="rotate(60 14 14)"
              />
              <ellipse
                cx="14"
                cy="14"
                rx="11"
                ry="4.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                transform="rotate(120 14 14)"
              />
            </svg>
            <span className="text-sm font-semibold tracking-tight text-[var(--text)]">
              React Concepts
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setJumpOpen(true)}
            className="inline-flex h-8 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 text-xs text-[var(--text-faint)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Jump to concept</span>
            <kbd className="hidden rounded border border-[var(--border)] bg-[var(--surface)] px-1 font-mono text-[10px] sm:inline">
              Ctrl K
            </kbd>
          </button>

          {activeLesson ? (
            <span className="hidden text-xs tabular-nums text-[var(--text-faint)] lg:inline">
              {completedSet.size}/{LESSONS.length} done
            </span>
          ) : null}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Main Content: Calm Home View OR 3-Zone Interactive Workspace */}
      {activeLesson ? (
        <div className="flex min-h-0 flex-1 overflow-hidden">
          {sidebarOpen || mobileMenuOpen ? (
            <Sidebar
              activeLessonId={activeLesson.id}
              completedSet={completedSet}
              mobileOpen={mobileMenuOpen}
              onSelectLesson={selectLesson}
              onGoHome={goHome}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
          ) : null}

          {/* Split Lesson + Interactive Lab (stacks vertically on narrow screens) */}
          <main
            ref={mainScrollRef}
            className="calm-scroll grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:overflow-hidden"
          >
            <div className="min-h-0 lg:overflow-hidden lg:border-r lg:border-[var(--border)]">
              <LessonPane
                lesson={activeLesson}
                isCompleted={completedSet.has(activeLesson.id)}
                onToggleComplete={() => toggleCompleted(activeLesson.id)}
                onSelectLesson={selectLesson}
                onApplySolution={(solution) => saveCode(activeLesson.id, solution)}
              />
            </div>

            <div className="min-h-0 border-t border-[var(--border)] lg:overflow-hidden lg:border-t-0">
              <CodeSandbox
                lesson={activeLesson}
                code={currentCode}
                isModified={isCodeModified}
                theme={theme}
                onChangeCode={(next) => saveCode(activeLesson.id, next)}
                onResetCode={() => clearSavedCode(activeLesson.id)}
              />
            </div>
          </main>
        </div>
      ) : (
        <div
          className={`home-shell flex min-h-0 flex-1 flex-col ${
            introState === 'showing' ? 'home-shell-under-intro' : 'home-shell-revealed'
          }`}
        >
          <HomeView
            completedSet={completedSet}
            lastLessonId={progress.lastLessonId}
            onStartLesson={selectLesson}
          />
        </div>
      )}

      <QuickJumpModal
        open={jumpOpen}
        completedSet={completedSet}
        activeLessonId={activeLesson?.id ?? null}
        onSelect={selectLesson}
        onClose={() => setJumpOpen(false)}
      />

      {introState !== 'done' && !activeLesson ? (
        <WelcomeIntro onExiting={startIntroExit} onDone={dismissIntro} />
      ) : null}
    </div>
  );
}
