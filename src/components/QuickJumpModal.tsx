import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Circle, Search, X } from 'lucide-react';
import { LESSONS, STAGE_BY_ID } from '../data/lessons';

interface QuickJumpModalProps {
  open: boolean;
  completedSet: Set<string>;
  activeLessonId: string | null;
  onSelect: (lessonId: string) => void;
  onClose: () => void;
}

export function QuickJumpModal({
  open,
  completedSet,
  activeLessonId,
  onSelect,
  onClose,
}: QuickJumpModalProps) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    window.setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LESSONS;
    return LESSONS.filter(
      (lesson) =>
        lesson.title.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, Math.max(matches.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === 'Enter' && matches[cursor]) {
      e.preventDefault();
      onSelect(matches[cursor].id);
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Jump to concept"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[var(--text-faint)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a React concept (e.g. state, useReducer, useMemo)…"
            className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-faint)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="rounded-md p-1 text-[var(--text-faint)] hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="calm-scroll max-h-80 overflow-y-auto p-2">
          {matches.length === 0 ? (
            <li className="px-4 py-8 text-center text-xs text-[var(--text-faint)]">
              No matching concepts found.
            </li>
          ) : (
            matches.map((lesson, idx) => {
              const stage = STAGE_BY_ID.get(lesson.stageId);
              const done = completedSet.has(lesson.id);
              const isSelected = idx === cursor;
              const isActive = lesson.id === activeLessonId;
              return (
                <li key={lesson.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setCursor(idx)}
                    onClick={() => {
                      onSelect(lesson.id);
                      onClose();
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      isSelected
                        ? 'bg-[var(--accent-soft)]'
                        : 'hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--success)]" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-[var(--border-strong)]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm font-medium ${
                            isActive || isSelected ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                          }`}
                        >
                          {lesson.order}. {lesson.title}
                        </span>
                        <span className="truncate text-[11px] text-[var(--text-faint)]">
                          {stage?.title}
                        </span>
                      </div>
                      <p className="truncate text-xs text-[var(--text-muted)]">
                        {lesson.summary}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[var(--text-faint)]">
                      {String(lesson.order).padStart(2, '0')}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}
