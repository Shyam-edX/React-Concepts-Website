import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Eye,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { LESSONS, STAGE_BY_ID } from '../data/lessons';
import type { Lesson } from '../types';
import { RenderVisualizer } from './RenderVisualizer';

interface LessonPaneProps {
  lesson: Lesson;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onSelectLesson: (lessonId: string) => void;
  onApplySolution: (code: string) => void;
}

export function LessonPane({
  lesson,
  isCompleted,
  onToggleComplete,
  onSelectLesson,
  onApplySolution,
}: LessonPaneProps) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [applied, setApplied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset helper toggles and jump back to the top whenever navigating to a new lesson
  useEffect(() => {
    setShowHint(false);
    setShowSolution(false);
    setApplied(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [lesson.id]);

  const stage = STAGE_BY_ID.get(lesson.stageId);
  const index = lesson.order - 1;
  const prevLesson = index > 0 ? LESSONS[index - 1] : null;
  const nextLesson = index < LESSONS.length - 1 ? LESSONS[index + 1] : null;

  const handleApply = () => {
    onApplySolution(lesson.solutionCode);
    setApplied(true);
    window.setTimeout(() => setApplied(false), 1800);
  };

  return (
    <div className="flex h-full min-h-0 flex-col bg-[var(--bg)]">
      <div
        ref={scrollRef}
        className="calm-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
      >
        <article className="mx-auto max-w-[65ch] space-y-6">
          {/* Calm header */}
          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-faint)]">
              <span>{stage ? `${stage.number} · ${stage.title}` : ''}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {lesson.order} of {LESSONS.length}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl">
              {lesson.title}
            </h1>
            <p className="text-[15px] leading-relaxed text-[var(--text-muted)]">
              {lesson.summary}
            </p>
          </header>

          {/* Short, scannable prose */}
          <section className="space-y-3.5 text-[14.5px] leading-[1.7] text-[var(--text)]">
            {lesson.explanation.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </section>

          {/* Key takeaways */}
          <section className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-faint)]">
              Key takeaways
            </h2>
            <ul className="mt-2 space-y-1.5 text-[13.5px] leading-relaxed text-[var(--text-muted)]">
              {lesson.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive Mental-Model Visualizer */}
          {lesson.visualizer ? <RenderVisualizer visualizer={lesson.visualizer} /> : null}

          {/* Micro-challenge card */}
          <section className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
                Mini-challenge
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              {lesson.challengePrompt}
            </p>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showHint ? 'Hide hint' : 'Show hint'}
              </button>

              <button
                type="button"
                onClick={() => setShowSolution((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              >
                <Eye className="h-3.5 w-3.5" />
                {showSolution ? 'Hide solution' : 'Show solution'}
              </button>
            </div>

            {showHint ? (
              <p className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 text-xs leading-relaxed text-[var(--text)]">
                <strong className="text-[var(--accent)]">Hint:</strong> {lesson.hint}
              </p>
            ) : null}

            {showSolution ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium text-[var(--text-faint)]">
                    Reference solution
                  </span>
                  <button
                    type="button"
                    onClick={handleApply}
                    className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-2.5 py-1 text-[11px] font-medium text-white transition hover:bg-[var(--accent-hover)] dark:text-slate-950"
                  >
                    {applied ? (
                      <>
                        <Check className="h-3 w-3" />
                        Applied to editor
                      </>
                    ) : (
                      'Apply to editor'
                    )}
                  </button>
                </div>
                <pre className="calm-scroll max-h-60 overflow-auto rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3 font-mono text-[12px] leading-relaxed text-[var(--text)]">
                  <code>{lesson.solutionCode}</code>
                </pre>
              </div>
            ) : null}
          </section>
        </article>
      </div>

      {/* Bottom prev / complete / next bar */}
      <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 sm:px-6">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson(prevLesson.id)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{prevLesson.title}</span>
            <span className="sm:hidden">Prev</span>
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
            isCompleted
              ? 'border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)]'
              : 'border-[var(--border-strong)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Completed
            </>
          ) : (
            <>
              <Circle className="h-3.5 w-3.5 text-[var(--text-faint)]" />
              Mark complete
            </>
          )}
        </button>

        {nextLesson ? (
          <button
            type="button"
            onClick={() => onSelectLesson(nextLesson.id)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[var(--accent-hover)] dark:text-slate-950"
          >
            <span className="hidden sm:inline">{nextLesson.title}</span>
            <span className="sm:hidden">Next</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <span className="text-xs font-medium text-[var(--success)]">
            End of guide
          </span>
        )}
      </footer>
    </div>
  );
}
