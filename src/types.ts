export type StageId = 'foundations' | 'composition' | 'interactivity' | 'advanced';

export type VisualizerId =
  | 'component-tree'
  | 'keys-reorder'
  | 'render-cycle'
  | 'state-batching'
  | 'purity-compare'
  | 'effect-timeline'
  | 'ref-vs-state'
  | 'context-tree'
  | 'portal-dom'
  | 'suspense-flow'
  | 'error-boundary'
  | 'reducer-flow'
  | 'memo-cache'
  | 'compiler-compare';

export interface Stage {
  id: StageId;
  number: string;
  title: string;
  description: string;
}

export interface Lesson {
  id: string;
  order: number;
  stageId: StageId;
  title: string;
  /** Short 1-line summary shown under the title and in search */
  summary: string;
  /** 2-3 calm, crisp paragraphs written in plain English */
  explanation: string[];
  /** Optional 2-3 crisp bullet points to remember */
  keyTakeaways: string[];
  /** Filename shown in the interactive code lab tab */
  fileName: string;
  /** Optional mental-model interactive diagram */
  visualizer?: VisualizerId;
  /** Whether to show a compact live console log strip below the preview */
  showConsole?: boolean;
  /** Micro-challenge prompt */
  challengePrompt: string;
  /** Helpful hint revealed only on click */
  hint: string;
  /** Starter code rendered immediately in the live sandbox */
  starterCode: string;
  /** Solution code revealed or applied on click */
  solutionCode: string;
}

export interface ProgressState {
  completedIds: string[];
  lastLessonId: string | null;
  savedCode: Record<string, string>;
}
