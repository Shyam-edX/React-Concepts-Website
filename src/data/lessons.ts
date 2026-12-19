import type { Lesson, Stage, StageId } from '../types';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';

export const STAGES: Stage[] = [
  {
    id: 'foundations',
    number: '01',
    title: 'Building Blocks',
    description: 'Components, JSX, curly braces, fragments, and props.',
  },
  {
    id: 'composition',
    number: '02',
    title: 'Composition & Lists',
    description: 'Children, stable keys, and how React renders UI.',
  },
  {
    id: 'interactivity',
    number: '03',
    title: 'Interactivity & State',
    description: 'Events, useState, controlled forms, hooks, and purity.',
  },
  {
    id: 'advanced',
    number: '04',
    title: 'Advanced Patterns',
    description: 'Effects, refs, context, portals, suspense, errors, useReducer, useMemo, and React Compiler.',
  },
];

export const LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export const LESSON_BY_ID = new Map<string, Lesson>(
  LESSONS.map((lesson) => [lesson.id, lesson])
);

export const STAGE_BY_ID = new Map<StageId, Stage>(
  STAGES.map((stage) => [stage.id, stage])
);

export const LESSONS_BY_STAGE = new Map<StageId, Lesson[]>(
  STAGES.map((stage) => [
    stage.id,
    LESSONS.filter((lesson) => lesson.stageId === stage.id),
  ])
);
