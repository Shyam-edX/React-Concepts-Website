import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Home,
  Search,
  X,
} from 'lucide-react';
import { LESSONS, LESSONS_BY_STAGE, STAGES } from '../data/lessons';
import type { StageId } from '../types';

interface SidebarProps {
  activeLessonId: string | null;
  completedSet: Set<string>;
  mobileOpen: boolean;
  onSelectLesson: (lessonId: string) => void;
  onGoHome: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeLessonId,
  completedSet,
  mobileOpen,
  onSelectLesson,
  onGoHome,
  onCloseMobile,
}: SidebarProps) {
  const activeStageId = useMemo<StageId>(() => {
    const match = LESSONS.find((l) => l.id === activeLessonId);
    return match?.stageId ?? 'foundations';
  }, [activeLessonId]);

  // Keep only the active stage expanded by default so learners see a small list, never a wall of items.
  const [expandedStageId, setExpandedStageId] = useState<StageId | null>(activeStageId);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setExpandedStageId(activeStageId);
  }, [activeStageId]);

  const trimmedQuery = query.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const filteredLessons = useMemo(() => {
    if (!isSearching) return [];
    return LESSONS.filter(
      (lesson) =>
        lesson.title.toLowerCase().includes(trimmedQuery) ||
        lesson.summary.toLowerCase().includes(trimmedQuery)
    );
  }, [isSearching, trimmedQuery]);

  const completedCount = completedSet.size;
  const pct = Math.round((completedCount / LESSONS.length) * 100);

  const sidebarContent = (
    <div className="flex h-full w-64 flex-col border-r border-[var(--border)] bg-[var(--surface)]">
      {/* Progress & quick filter */}
      <div className="space-y-3 border-b border-[var(--border)] p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--text)]">Progress</span>
          <span className="tabular-nums text-[var(--text-faint)]">
            {completedCount} / {LESSONS.length}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-subtle)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-faint)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter concepts…"
            aria-label="Filter concepts"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] py-1.5 pl-8 pr-7 text-xs text-[var(--text)] placeholder:text-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-faint)] hover:text-[var(--text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Stage accordion OR filtered search results */}
      <nav aria-label="React concepts curriculum" className="calm-scroll flex-1 overflow-y-auto p-2">
        {isSearching ? (
          filteredLessons.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-[var(--text-faint)]">
              No concepts match &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filteredLessons.map((lesson) => {
                const isActive = lesson.id === activeLessonId;
                const done = completedSet.has(lesson.id);
                return (
                  <li key={lesson.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectLesson(lesson.id);
                        onCloseMobile();
                      }}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                        isActive
                          ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                          : 'text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]'
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />
                      ) : (
                        <Circle className="h-3.5 w-3.5 shrink-0 text-[var(--border-strong)]" />
                      )}
                      <span className="truncate">{lesson.title}</span>
                      <span className="ml-auto font-mono text-[10px] text-[var(--text-faint)]">
                        {String(lesson.order).padStart(2, '0')}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )
        ) : (
          <div className="space-y-1">
            {STAGES.map((stage) => {
              const items = LESSONS_BY_STAGE.get(stage.id) ?? [];
              const stageDone = items.filter((item) => completedSet.has(item.id)).length;
              const isExpanded = expandedStageId === stage.id;
              return (
                <div key={stage.id} className="rounded-lg">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedStageId((prev) => (prev === stage.id ? null : stage.id))
                    }
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition hover:bg-[var(--surface-subtle)]"
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--text-faint)]" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-faint)]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate text-xs font-semibold text-[var(--text)]">
                          {stage.number} · {stage.title}
                        </span>
                        <span className="shrink-0 text-[10px] tabular-nums text-[var(--text-faint)]">
                          {stageDone}/{items.length}
                        </span>
                      </div>
                    </div>
                  </button>

                  {isExpanded ? (
                    <ul className="mt-0.5 space-y-0.5 pl-4">
                      {items.map((lesson) => {
                        const isActive = lesson.id === activeLessonId;
                        const done = completedSet.has(lesson.id);
                        return (
                          <li key={lesson.id}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectLesson(lesson.id);
                                onCloseMobile();
                              }}
                              className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[13px] transition ${
                                isActive
                                  ? 'bg-[var(--accent-soft)] font-medium text-[var(--accent)]'
                                  : 'text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]'
                              }`}
                            >
                              {done ? (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--success)]" />
                              ) : (
                                <Circle className="h-3.5 w-3.5 shrink-0 text-[var(--border-strong)]" />
                              )}
                              <span className="truncate">{lesson.title}</span>
                              <span className="ml-auto font-mono text-[10px] text-[var(--text-faint)]">
                                {String(lesson.order).padStart(2, '0')}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </nav>

      {/* Quiet footer link */}
      <div className="border-t border-[var(--border)] p-2.5">
        <button
          type="button"
          onClick={() => {
            onGoHome();
            onCloseMobile();
          }}
          className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-[var(--text-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
        >
          <Home className="h-3.5 w-3.5" />
          Back to overview
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden h-full shrink-0 md:block">{sidebarContent}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/40"
          />
          <div className="relative z-10 h-full shadow-xl">
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="absolute right-2 top-2 rounded-md p-1 text-[var(--text-faint)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </div>
        </div>
      ) : null}
    </>
  );
}
