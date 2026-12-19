import { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

function NodeBox({
  label,
  sublabel,
  active,
  flash,
  onClick,
  tone = 'default',
}: {
  label: string;
  sublabel?: string;
  active?: boolean;
  flash?: boolean;
  onClick?: () => void;
  tone?: 'default' | 'accent' | 'success' | 'danger' | 'muted';
}) {
  const toneClass =
    tone === 'accent'
      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
      : tone === 'success'
        ? 'border-[var(--success)] bg-[var(--success-soft)] text-[var(--success)]'
        : tone === 'danger'
          ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]'
          : tone === 'muted'
            ? 'border-dashed border-[var(--border-strong)] bg-transparent text-[var(--text-faint)]'
            : active
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]'
              : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)]';

  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition ${toneClass} ${
        onClick ? 'hover:border-[var(--accent)]' : ''
      } ${flash ? 'render-flash' : ''}`}
    >
      <div className="font-mono">{label}</div>
      {sublabel ? (
        <div className="mt-0.5 font-sans text-[11px] font-normal text-[var(--text-faint)]">
          {sublabel}
        </div>
      ) : null}
    </Tag>
  );
}

const TREE_INFO = new Map<string, string>([
  ['App', 'Root component. Holds shared layout and renders Header + Feed.'],
  ['Header', 'Displays the brand title and top-level navigation.'],
  ['Feed', 'Container component that maps data into multiple PostCard instances.'],
  ['PostCard', 'Reusable card component rendered once per item with different props.'],
  ['LikeBtn', 'Leaf interactive component that owns its own local toggle state.'],
]);

export function ComponentTreeVisualizer() {
  const [selected, setSelected] = useState('App');
  const info = TREE_INFO.get(selected) ?? '';

  return (
    <div className="space-y-3">
      <div className="flex flex-col items-center gap-2">
        <NodeBox
          label="<App />"
          active={selected === 'App'}
          onClick={() => setSelected('App')}
        />
        <div className="h-3 w-px bg-[var(--border-strong)]" />
        <div className="flex items-start gap-6">
          <NodeBox
            label="<Header />"
            active={selected === 'Header'}
            onClick={() => setSelected('Header')}
          />
          <div className="flex flex-col items-center gap-2">
            <NodeBox
              label="<Feed />"
              active={selected === 'Feed'}
              onClick={() => setSelected('Feed')}
            />
            <div className="h-3 w-px bg-[var(--border-strong)]" />
            <div className="flex gap-2">
              <NodeBox
                label="<PostCard />"
                active={selected === 'PostCard'}
                onClick={() => setSelected('PostCard')}
              />
              <NodeBox
                label="<LikeBtn />"
                active={selected === 'LikeBtn'}
                onClick={() => setSelected('LikeBtn')}
              />
            </div>
          </div>
        </div>
      </div>
      <p className="rounded-lg bg-[var(--surface-subtle)] px-3 py-2 text-xs text-[var(--text-muted)]">
        <span className="font-mono font-semibold text-[var(--accent)]">&lt;{selected} /&gt;</span>{' '}
        — {info}
      </p>
    </div>
  );
}

const INITIAL_ROWS = [
  { id: 'a', label: 'Components', tag: 'Pinned note' },
  { id: 'b', label: 'JSX', tag: '' },
  { id: 'c', label: 'Props', tag: '' },
];

const STUCK_TAG = 'Pinned note';

export function KeysReorderVisualizer() {
  const [mode, setMode] = useState<'index' | 'id'>('index');
  const [rows, setRows] = useState(INITIAL_ROWS);

  const reverse = () => {
    setRows((prev) => [...prev].reverse());
  };

  const reset = () => {
    setRows(INITIAL_ROWS);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => setMode('index')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              mode === 'index'
                ? 'bg-[var(--surface)] text-[var(--danger)] shadow-xs'
                : 'text-[var(--text-muted)]'
            }`}
          >
            key={'{index}'}
          </button>
          <button
            type="button"
            onClick={() => setMode('id')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              mode === 'id'
                ? 'bg-[var(--surface)] text-[var(--success)] shadow-xs'
                : 'text-[var(--text-muted)]'
            }`}
          >
            key={'{item.id}'}
          </button>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={reverse}
            className="rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white dark:text-slate-950"
          >
            Reverse
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--text-faint)] hover:text-[var(--text)]"
            aria-label="Reset rows"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <ul className="space-y-1.5">
        {rows.map((row, index) => {
          const badgeText = mode === 'index' ? (index === 0 ? STUCK_TAG : '') : row.tag;
          const isBug = mode === 'index' && index === 0 && row.id !== 'a';
          return (
            <li
              key={mode === 'id' ? row.id : index}
              className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs"
            >
              <span className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-[var(--text-faint)]">
                  key={mode === 'id' ? `"${row.id}"` : index}
                </span>
                <span className="font-medium">{row.label}</span>
              </span>
              {badgeText ? (
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                    isBug
                      ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                      : 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  }`}
                >
                  {isBug ? `${badgeText} (wrong row!)` : badgeText}
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const PHASES = [
  { name: '1. Trigger', detail: 'State changes via setCount(c => c + 1).' },
  { name: '2. Render', detail: 'React calls App() to compute the next UI tree.' },
  { name: '3. Commit', detail: 'React updates only the changed DOM text node.' },
];

export function RenderCycleVisualizer() {
  const [step, setStep] = useState(0);
  const [count, setCount] = useState(1);

  const next = () => {
    if (step === 2) {
      setStep(0);
      setCount((c) => c + 1);
    } else {
      setStep((s) => s + 1);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {PHASES.map((phase, idx) => (
          <div key={phase.name} className="flex items-center gap-1.5">
            <div
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                idx === step
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-faint)]'
              }`}
            >
              {phase.name}
            </div>
            {idx < 2 ? <ArrowRight className="h-3 w-3 text-[var(--text-faint)]" /> : null}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--surface-subtle)] px-3 py-2">
        <div className="text-xs text-[var(--text-muted)]">
          {PHASES[step].detail}{' '}
          <span className="font-mono font-semibold text-[var(--text)]">
            DOM: {step === 2 ? count + 1 : count}
          </span>
        </div>
        <button
          type="button"
          onClick={next}
          className="shrink-0 rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white dark:text-slate-950"
        >
          {step === 2 ? 'Trigger again' : 'Next step'}
        </button>
      </div>
    </div>
  );
}

export function StateBatchingVisualizer() {
  const [count, setCount] = useState(0);
  const [note, setNote] = useState('Click either button to compare React’s batch queue.');

  const runStale = () => {
    const snap = count;
    setCount(snap + 1);
    setCount(snap + 1);
    setCount(snap + 1);
    setNote(`Stale queue: [${snap}+1, ${snap}+1, ${snap}+1] → lands on ${snap + 1}`);
  };

  const runUpdater = () => {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setNote(`Updater queue: c => c+1 chained 3× → lands on ${count + 3}`);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-xs text-[var(--text-faint)]">count =</span>
          <span className="font-mono text-2xl font-semibold tabular-nums text-[var(--text)]">
            {count}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={runStale}
            className="rounded-lg border border-[var(--danger)] bg-[var(--danger-soft)] px-2.5 py-1 text-xs font-medium text-[var(--danger)]"
          >
            setCount(count + 1) ×3
          </button>
          <button
            type="button"
            onClick={runUpdater}
            className="rounded-lg border border-[var(--success)] bg-[var(--success-soft)] px-2.5 py-1 text-xs font-medium text-[var(--success)]"
          >
            setCount(c =&gt; c + 1) ×3
          </button>
          <button
            type="button"
            onClick={() => {
              setCount(0);
              setNote('Reset to 0.');
            }}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs text-[var(--text-faint)]"
          >
            Reset
          </button>
        </div>
      </div>
      <p className="rounded-lg bg-[var(--surface-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--text-muted)]">
        {note}
      </p>
    </div>
  );
}

export function PurityCompareVisualizer() {
  const [renders, setRenders] = useState(1);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--text-muted)]">
          Simulated renders: <strong className="font-mono">{renders}</strong>
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setRenders((r) => r + 1)}
            className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white dark:text-slate-950"
          >
            <Sparkles className="h-3 w-3" />
            Re-render
          </button>
          <button
            type="button"
            onClick={() => setRenders(1)}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs text-[var(--text-faint)]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--danger)] bg-[var(--danger-soft)] p-3 text-xs">
          <p className="font-semibold text-[var(--danger)]">Impure (mutates outer variable)</p>
          <p className="mt-1 font-mono text-[var(--text)]">
            Guest #{renders * 2 - 1}, Guest #{renders * 2}
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            Numbers drift every time React re-renders.
          </p>
        </div>
        <div className="rounded-lg border border-[var(--success)] bg-[var(--success-soft)] p-3 text-xs">
          <p className="font-semibold text-[var(--success)]">Pure (reads seat prop)</p>
          <p className="mt-1 font-mono text-[var(--text)]">Guest #1, Guest #2</p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            Same output on render #{renders}.
          </p>
        </div>
      </div>
    </div>
  );
}
