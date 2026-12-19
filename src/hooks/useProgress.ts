import { useCallback, useEffect, useState } from 'react';
import type { ProgressState } from '../types';

const STORAGE_KEY = 'react-concepts:progress:v1';

const EMPTY_STATE: ProgressState = {
  completedIds: [],
  lastLessonId: null,
  savedCode: {},
};

function readInitialProgress(): ProgressState {
  if (typeof window === 'undefined') return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      completedIds: Array.isArray(parsed.completedIds)
        ? parsed.completedIds.filter((id): id is string => typeof id === 'string')
        : [],
      lastLessonId: typeof parsed.lastLessonId === 'string' ? parsed.lastLessonId : null,
      savedCode:
        parsed.savedCode && typeof parsed.savedCode === 'object' ? parsed.savedCode : {},
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(readInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Storage quota or private mode — fail quietly
    }
  }, [progress]);

  const toggleCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedIds.includes(lessonId);
      const completedIds = exists
        ? prev.completedIds.filter((id) => id !== lessonId)
        : [...prev.completedIds, lessonId];
      return { ...prev, completedIds };
    });
  }, []);

  const markCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedIds.includes(lessonId)) return prev;
      return { ...prev, completedIds: [...prev.completedIds, lessonId] };
    });
  }, []);

  const setLastLessonId = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.lastLessonId === lessonId) return prev;
      return { ...prev, lastLessonId: lessonId };
    });
  }, []);

  const saveCode = useCallback((lessonId: string, code: string) => {
    setProgress((prev) => {
      if (prev.savedCode[lessonId] === code) return prev;
      return {
        ...prev,
        savedCode: { ...prev.savedCode, [lessonId]: code },
      };
    });
  }, []);

  const clearSavedCode = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (!(lessonId in prev.savedCode)) return prev;
      const nextSaved = { ...prev.savedCode };
      delete nextSaved[lessonId];
      return { ...prev, savedCode: nextSaved };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress(EMPTY_STATE);
  }, []);

  return {
    progress,
    toggleCompleted,
    markCompleted,
    setLastLessonId,
    saveCode,
    clearSavedCode,
    resetAllProgress,
  };
}
