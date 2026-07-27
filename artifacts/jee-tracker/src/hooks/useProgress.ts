import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'jee-progress';

export function useProgress() {
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return new Set(JSON.parse(stored) as string[]);
      }
    } catch (e) {
      console.error('Failed to parse jee-progress from localStorage', e);
    }
    return new Set<string>();
  });

  // Sync to local storage whenever completedIds changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
  }, [completedIds]);

  const toggleTopic = useCallback((id: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const markUnit = useCallback((unitTopicIds: string[]) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      unitTopicIds.forEach((id) => next.add(id));
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setCompletedIds(new Set<string>());
  }, []);

  return { completedIds, toggleTopic, markUnit, resetAll };
}
