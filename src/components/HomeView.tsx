import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { LESSONS, LESSONS_BY_STAGE, STAGES } from '../data/lessons';
import type { StageId } from '../types';

interface HomeViewProps {
  completedSet: Set<string>;
  lastLessonId: string | null;
  onStartLesson: (lessonId: string) => void;
}

export function HomeView({
  completedSet,
  lastLessonId,
  onStartLesson,
}: HomeViewProps) {
  const completedCount = completedSet.size;
  const resumeLesson =
    (lastLessonId ? LESSONS.find((l) => l.id === lastLessonId) : null) ??
    LESSONS.find((l) => !completedSet.has(l.id)) ??
    LESSONS[0];

  const hasProgress = completedCount > 0 || Boolean(lastLessonId);
  const progressPct = Math.round((completedCount / LESSONS.length) * 100);

  const openStage = (stageId: StageId) => {
    const items = LESSONS_BY_STAGE.get(stageId) ?? [];
    const nextIncomplete = items.find((item) => !completedSet.has(item.id));
    onStartLesson((nextIncomplete ?? items[0]).id);
  };

  return (
    <main className="calm-scroll flex-1 overflow-y-auto">
      <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-center px-6 py-14 sm:py-20">
        {/* Quiet, spacious hero */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-faint)]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {LESSONS.length} interactive concepts · {STAGES.length} short stages
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl sm:leading-[1.12]">
            Learn React concepts,
            <br />
            one calm step at a time.
          </h1>

          <p className="max-w-xl text-[15.5px] leading-relaxed text-[var(--text-muted)]">
            Each concept pairs a short plain-English note with an interactive mental
            model, a live editable playground, and one tiny challenge — so you build
            real fluency without walls of text.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onStartLesson(resumeLesson.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-[var(--accent-hover)] dark:text-slate-950"
            >
              {hasProgress ? `Continue: ${resumeLesson.title}` : 'Start learning'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {completedCount > 0 ? (
            <div className="max-w-xs space-y-1.5 pt-2">
              <div className="flex items-center justify-between text-xs text-[var(--text-faint)]">
                <span>Your progress</span>
                <span className="tabular-nums font-medium text-[var(--text)]">
                  {completedCount} of {LESSONS.length} done ({progressPct}%)
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                <div
                  className="h-full rounded-full bg-[var(--success)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          ) : null}
        </section>

        {/* Minimal 4-stage roadmap */}
        <section className="mt-14 space-y-3" aria-label="Learning stages">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-faint)]">
            Four progressive stages
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {STAGES.map((stage) => {
              const items = LESSONS_BY_STAGE.get(stage.id) ?? [];
              const done = items.filter((item) => completedSet.has(item.id)).length;
              const isStageDone = done === items.length && items.length > 0;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => openStage(stage.id)}
                  className="group flex flex-col items-start rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left transition hover:border-[var(--accent)]"
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs font-medium text-[var(--accent)]">
                      Stage {stage.number}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs tabular-nums text-[var(--text-faint)]">
                      {isStageDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                      ) : null}
                      {done > 0 ? `${done}/${items.length}` : `${items.length} concepts`}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent)]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <footer className="mt-12 text-xs text-[var(--text-faint)]">
          Progress and code edits save automatically in your browser. Press{' '}
          <kbd className="rounded border border-[var(--border)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px]">
            Ctrl K
          </kbd>{' '}
          anytime to jump straight to a concept.
        </footer>
      </div>
    </main>
  );
}
