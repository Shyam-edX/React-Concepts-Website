import type { VisualizerId } from '../types';
import {
  ComponentTreeVisualizer,
  KeysReorderVisualizer,
  PurityCompareVisualizer,
  RenderCycleVisualizer,
  StateBatchingVisualizer,
} from './visualizers/CoreVisualizers';
import {
  CompilerCompareVisualizer,
  ContextTreeVisualizer,
  EffectTimelineVisualizer,
  ErrorBoundaryVisualizer,
  MemoCacheVisualizer,
  PortalDomVisualizer,
  ReducerFlowVisualizer,
  RefVsStateVisualizer,
  SuspenseFlowVisualizer,
} from './visualizers/AdvancedVisualizers';

const LABELS: Record<VisualizerId, string> = {
  'component-tree': 'Try it: Inspect the component tree',
  'keys-reorder': 'Try it: Reverse with index vs ID keys',
  'render-cycle': 'Try it: Step through Trigger → Render → Commit',
  'state-batching': 'Try it: Stale snapshot vs updater queue',
  'purity-compare': 'Try it: Re-render pure vs impure components',
  'effect-timeline': 'Try it: Watch the Effect lifecycle',
  'ref-vs-state': 'Try it: Ref vs State re-renders',
  'context-tree': 'Try it: Prop drilling vs Context',
  'portal-dom': 'Try it: Normal DOM vs Portal teleport',
  'suspense-flow': 'Try it: Watch Suspense swap fallback',
  'error-boundary': 'Try it: Crash one widget safely',
  'reducer-flow': 'Try it: Dispatch actions through a reducer',
  'memo-cache': 'Try it: Cache hit vs dependency recompute',
  'compiler-compare': 'Compare: Manual memoization vs React Compiler',
};

function renderWidget(id: VisualizerId) {
  switch (id) {
    case 'component-tree':
      return <ComponentTreeVisualizer />;
    case 'keys-reorder':
      return <KeysReorderVisualizer />;
    case 'render-cycle':
      return <RenderCycleVisualizer />;
    case 'state-batching':
      return <StateBatchingVisualizer />;
    case 'purity-compare':
      return <PurityCompareVisualizer />;
    case 'effect-timeline':
      return <EffectTimelineVisualizer />;
    case 'ref-vs-state':
      return <RefVsStateVisualizer />;
    case 'context-tree':
      return <ContextTreeVisualizer />;
    case 'portal-dom':
      return <PortalDomVisualizer />;
    case 'suspense-flow':
      return <SuspenseFlowVisualizer />;
    case 'error-boundary':
      return <ErrorBoundaryVisualizer />;
    case 'reducer-flow':
      return <ReducerFlowVisualizer />;
    case 'memo-cache':
      return <MemoCacheVisualizer />;
    case 'compiler-compare':
      return <CompilerCompareVisualizer />;
  }
}

export function RenderVisualizer({ visualizer }: { visualizer: VisualizerId }) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-3 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        <h3 className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
          {LABELS[visualizer]}
        </h3>
      </div>
      {renderWidget(visualizer)}
    </section>
  );
}
