import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, RotateCcw } from 'lucide-react';

export function EffectTimelineVisualizer() {
  const [mounted, setMounted] = useState(false);
  const [dep, setDep] = useState(0);
  const [events, setEvents] = useState<string[]>([
    'Idle — click Mount to watch the Effect lifecycle.',
  ]);

  const push = (entries: string[]) => {
    setEvents((prev) => [...entries, ...prev].slice(0, 5));
  };

  const handleMount = () => {
    setMounted(true);
    setDep(1);
    push(['Effect setup ran (dep=1)', 'DOM committed']);
  };

  const handleUpdate = () => {
    const next = dep + 1;
    setDep(next);
    push([`Effect setup ran (dep=${next})`, `Cleanup ran (dep=${dep})`, 'DOM updated']);
  };

  const handleUnmount = () => {
    setMounted(false);
    push([`Cleanup ran (dep=${dep}) — unmounted`]);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={handleMount}
          disabled={mounted}
          className="rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white disabled:opacity-40 dark:text-slate-950"
        >
          Mount
        </button>
        <button
          type="button"
          onClick={handleUpdate}
          disabled={!mounted}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium disabled:opacity-40"
        >
          Update dep
        </button>
        <button
          type="button"
          onClick={handleUnmount}
          disabled={!mounted}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium disabled:opacity-40"
        >
          Unmount
        </button>
      </div>
      <ol className="space-y-1 rounded-lg bg-[var(--surface-subtle)] p-2.5 font-mono text-[11px]">
        {events.map((evt, idx) => (
          <li
            key={`${evt}-${idx}`}
            className={idx === 0 ? 'text-[var(--accent)]' : 'text-[var(--text-faint)]'}
          >
            {idx === 0 ? '→ ' : '  '}
            {evt}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function RefVsStateVisualizer() {
  const [stateCount, setStateCount] = useState(0);
  const [renderFlashKey, setRenderFlashKey] = useState(0);
  const refBox = useRef(0);
  const rendersRef = useRef(1);
  const [shownRef, setShownRef] = useState(0);

  const bumpState = () => {
    rendersRef.current += 1;
    setStateCount((s) => s + 1);
    setShownRef(refBox.current);
    setRenderFlashKey((k) => k + 1);
  };

  const bumpRef = () => {
    refBox.current += 1;
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <div
          key={renderFlashKey}
          className={`rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-3 ${
            renderFlashKey > 0 ? 'render-flash' : ''
          }`}
        >
          <p className="font-mono text-[11px] text-[var(--accent)]">useState</p>
          <p className="mt-1 text-lg font-semibold tabular-nums">{stateCount}</p>
          <button
            type="button"
            onClick={bumpState}
            className="mt-2 rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white dark:text-slate-950"
          >
            +1 state (re-renders)
          </button>
        </div>

        <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-3">
          <p className="font-mono text-[11px] text-[var(--text-faint)]">useRef</p>
          <p className="mt-1 text-lg font-semibold tabular-nums">{shownRef}</p>
          <button
            type="button"
            onClick={bumpRef}
            className="mt-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs font-medium"
          >
            +1 ref (quiet!)
          </button>
        </div>
      </div>
      <p className="text-[11px] text-[var(--text-muted)]">
        Component renders: <strong className="font-mono">{rendersRef.current}</strong>. Click
        &ldquo;+1 ref&rdquo; twice, then &ldquo;+1 state&rdquo; — the stored ref value reveals
        itself on the next render!
      </p>
    </div>
  );
}

export function ContextTreeVisualizer() {
  const [mode, setMode] = useState<'drill' | 'context'>('drill');

  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5 text-xs">
        <button
          type="button"
          onClick={() => setMode('drill')}
          className={`rounded-md px-2.5 py-1 font-medium transition ${
            mode === 'drill' ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs' : 'text-[var(--text-muted)]'
          }`}
        >
          Prop drilling
        </button>
        <button
          type="button"
          onClick={() => setMode('context')}
          className={`rounded-md px-2.5 py-1 font-medium transition ${
            mode === 'context' ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs' : 'text-[var(--text-muted)]'
          }`}
        >
          Context Provider
        </button>
      </div>

      <div className="flex flex-col items-center gap-1.5 text-xs">
        <div className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1 font-mono font-medium text-[var(--accent)]">
          {mode === 'drill' ? 'App (theme="dark")' : '<ThemeContext.Provider value="dark">'}
        </div>
        <ArrowDown className="h-3 w-3 text-[var(--text-faint)]" />
        <div
          className={`rounded-lg border px-3 py-1 font-mono ${
            mode === 'drill'
              ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]'
              : 'border-dashed border-[var(--border-strong)] text-[var(--text-faint)]'
          }`}
        >
          {mode === 'drill' ? 'Layout (forwards theme prop)' : 'Layout (skips theme completely)'}
        </div>
        <ArrowDown className="h-3 w-3 text-[var(--text-faint)]" />
        <div
          className={`rounded-lg border px-3 py-1 font-mono ${
            mode === 'drill'
              ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]'
              : 'border-dashed border-[var(--border-strong)] text-[var(--text-faint)]'
          }`}
        >
          {mode === 'drill' ? 'Sidebar (forwards theme prop)' : 'Sidebar (skips theme completely)'}
        </div>
        <ArrowDown className="h-3 w-3 text-[var(--text-faint)]" />
        <div className="rounded-lg border border-[var(--success)] bg-[var(--success-soft)] px-3 py-1 font-mono font-medium text-[var(--success)]">
          {mode === 'drill' ? 'Button (uses props.theme)' : 'Button (useContext(ThemeContext))'}
        </div>
      </div>
    </div>
  );
}

export function PortalDomVisualizer() {
  const [usePortal, setUsePortal] = useState(true);

  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5 text-xs">
        <button
          type="button"
          onClick={() => setUsePortal(false)}
          className={`rounded-md px-2.5 py-1 font-medium ${
            !usePortal ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs' : 'text-[var(--text-muted)]'
          }`}
        >
          Without Portal
        </button>
        <button
          type="button"
          onClick={() => setUsePortal(true)}
          className={`rounded-md px-2.5 py-1 font-medium ${
            usePortal ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs' : 'text-[var(--text-muted)]'
          }`}
        >
          With createPortal
        </button>
      </div>

      <div className="grid gap-2 text-xs sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <p className="font-mono text-[11px] text-[var(--text-faint)]">&lt;div id=&quot;root&quot;&gt; (overflow: hidden)</p>
          <div className="mt-2 rounded border border-dashed border-[var(--border-strong)] p-2">
            <span className="font-mono">&lt;Card /&gt;</span>
            {!usePortal ? (
              <div className="mt-1.5 rounded bg-[var(--danger-soft)] px-2 py-1 text-[11px] font-medium text-[var(--danger)]">
                Modal (clipped by Card!)
              </div>
            ) : (
              <p className="mt-1 text-[11px] text-[var(--text-faint)]">Modal teleported out →</p>
            )}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5">
          <p className="font-mono text-[11px] text-[var(--text-faint)]">&lt;body&gt; (top level)</p>
          {usePortal ? (
            <div className="mt-2 inline-flex items-center gap-1 rounded bg-[var(--accent-soft)] px-2.5 py-1.5 font-medium text-[var(--accent)]">
              <ArrowUpRight className="h-3.5 w-3.5" />
              Modal (renders freely above all)
            </div>
          ) : (
            <p className="mt-2 text-[11px] text-[var(--text-faint)]">Empty</p>
          )}
        </div>
      </div>
    </div>
  );
}

export function SuspenseFlowVisualizer() {
  const [status, setStatus] = useState<'ready' | 'pending'>('ready');

  const trigger = () => {
    setStatus('pending');
    window.setTimeout(() => setStatus('ready'), 1200);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-[var(--text-muted)]">
          status:{' '}
          <strong className={status === 'pending' ? 'text-[var(--accent)]' : 'text-[var(--success)]'}>
            {status}
          </strong>
        </span>
        <button
          type="button"
          onClick={trigger}
          disabled={status === 'pending'}
          className="rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white disabled:opacity-50 dark:text-slate-950"
        >
          Simulate async load
        </button>
      </div>
      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3 text-xs">
        <p className="mb-1.5 font-mono text-[11px] text-[var(--text-faint)]">
          &lt;Suspense fallback=&quot;Skeleton&quot;&gt;
        </p>
        {status === 'pending' ? (
          <div className="space-y-1.5 animate-pulse">
            <div className="h-2.5 w-28 rounded bg-[var(--border-strong)]" />
            <div className="h-2.5 w-44 rounded bg-[var(--border)]" />
          </div>
        ) : (
          <p className="font-medium text-[var(--success)]">
            Profile card loaded — fallback swapped out automatically.
          </p>
        )}
      </div>
    </div>
  );
}

export function ErrorBoundaryVisualizer() {
  const [crashed, setCrashed] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[var(--text-muted)]">Isolate failures to one branch:</span>
        {crashed ? (
          <button
            type="button"
            onClick={() => setCrashed(false)}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium"
          >
            <RotateCcw className="h-3 w-3" />
            Recover
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCrashed(true)}
            className="rounded-lg border border-[var(--danger)] bg-[var(--danger-soft)] px-2.5 py-1 text-xs font-medium text-[var(--danger)]"
          >
            Crash Chart
          </button>
        )}
      </div>
      <div className="grid gap-2 text-xs sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--success)] bg-[var(--success-soft)] p-2.5">
          <p className="font-mono font-medium text-[var(--success)]">&lt;Sidebar /&gt;</p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">Still working normally!</p>
        </div>
        <div
          className={`rounded-lg border p-2.5 ${
            crashed
              ? 'border-[var(--danger)] bg-[var(--danger-soft)]'
              : 'border-[var(--border-strong)] bg-[var(--surface)]'
          }`}
        >
          <p className="font-mono font-medium text-[var(--text)]">
            &lt;ErrorBoundary&gt;
          </p>
          <p className="mt-1 text-[11px] text-[var(--text-muted)]">
            {crashed
              ? 'Caught error in <Chart /> — showing calm fallback UI.'
              : '<Chart /> rendered without errors.'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ReducerFlowVisualizer() {
  const [count, setCount] = useState(0);
  const [lastAction, setLastAction] = useState('none yet');
  const [flashKey, setFlashKey] = useState(0);

  const send = (action: { type: 'inc' | 'dec' | 'reset' }) => {
    setLastAction(`{ type: '${action.type}' }`);
    setCount((prev) =>
      action.type === 'inc' ? prev + 1 : action.type === 'dec' ? prev - 1 : 0
    );
    setFlashKey((k) => k + 1);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => send({ type: 'inc' })}
          className="rounded-lg bg-[var(--accent)] px-2.5 py-1 font-mono text-xs font-medium text-white dark:text-slate-950"
        >
          dispatch inc
        </button>
        <button
          type="button"
          onClick={() => send({ type: 'dec' })}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs font-medium"
        >
          dispatch dec
        </button>
        <button
          type="button"
          onClick={() => send({ type: 'reset' })}
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-faint)]"
        >
          dispatch reset
        </button>
      </div>

      <div className="grid gap-2 text-xs sm:grid-cols-3">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-faint)]">
            1. Action
          </p>
          <p className="mt-1 font-mono text-[11px] text-[var(--accent)]">{lastAction}</p>
        </div>
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-2.5">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-faint)]">
            2. Reducer
          </p>
          <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
            (state, action) → next
          </p>
        </div>
        <div
          key={flashKey}
          className={`rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-2.5 ${
            flashKey > 0 ? 'render-flash' : ''
          }`}
        >
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-faint)]">
            3. New State
          </p>
          <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
            {'{ '}count: {count}{' }'}
          </p>
        </div>
      </div>
    </div>
  );
}

export function MemoCacheVisualizer() {
  const [query, setQuery] = useState('hooks');
  const [unrelated, setUnrelated] = useState(0);
  const [computes, setComputes] = useState(1);
  const [lastResult, setLastResult] = useState<'hit' | 'miss'>('miss');

  const changeQuery = () => {
    setQuery((q) => (q === 'hooks' ? 'refs' : 'hooks'));
    setComputes((c) => c + 1);
    setLastResult('miss');
  };

  const bumpUnrelated = () => {
    setUnrelated((u) => u + 1);
    setLastResult('hit');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={changeQuery}
          className="rounded-lg bg-[var(--accent)] px-2.5 py-1 text-xs font-medium text-white dark:text-slate-950"
        >
          Change dependency (query)
        </button>
        <button
          type="button"
          onClick={bumpUnrelated}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium"
        >
          Unrelated state ({unrelated})
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-xs">
        <span className="font-mono text-[var(--text-muted)]">
          deps: [&quot;{query}&quot;] · runs: <strong>{computes}</strong>
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
            lastResult === 'hit'
              ? 'bg-[var(--success-soft)] text-[var(--success)]'
              : 'bg-[var(--accent-soft)] text-[var(--accent)]'
          }`}
        >
          {lastResult === 'hit' ? 'Cache hit — skipped work!' : 'Recomputed for new dep'}
        </span>
      </div>
    </div>
  );
}

export function CompilerCompareVisualizer() {
  const [mode, setMode] = useState<'manual' | 'compiler'>('manual');

  return (
    <div className="space-y-3">
      <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-0.5 text-xs">
        <button
          type="button"
          onClick={() => setMode('manual')}
          className={`rounded-md px-2.5 py-1 font-medium transition ${
            mode === 'manual'
              ? 'bg-[var(--surface)] text-[var(--text)] shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          Without Compiler
        </button>
        <button
          type="button"
          onClick={() => setMode('compiler')}
          className={`rounded-md px-2.5 py-1 font-medium transition ${
            mode === 'compiler'
              ? 'bg-[var(--surface)] text-[var(--accent)] shadow-xs'
              : 'text-[var(--text-muted)]'
          }`}
        >
          With React Compiler
        </button>
      </div>

      <pre className="calm-scroll overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] p-3 font-mono text-[11.5px] leading-relaxed text-[var(--text)]">
        {mode === 'manual'
          ? `function List({ items, filter }) {
  const visible = useMemo(
    () => items.filter((i) => i.type === filter),
    [items, filter]
  );
  const onPick = useCallback((id) => pick(id), [pick]);
  return <Row items={visible} onPick={onPick} />;
}`
          : `function List({ items, filter }) {
  // React Compiler memoizes values & handlers at build time
  const visible = items.filter((i) => i.type === filter);
  const onPick = (id) => pick(id);
  return <Row items={visible} onPick={onPick} />;
}`}
      </pre>
      <p className="text-[11px] text-[var(--text-muted)]">
        {mode === 'manual'
          ? 'Easy to clutter components or miss a dependency inside useMemo / useCallback.'
          : 'Write plain, pure React code — the compiler handles fine-grained caching automatically.'}
      </p>
    </div>
  );
}
