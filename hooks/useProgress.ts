import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'math5:progress:v1';

export interface TopicProgress {
  completed: boolean;
  bestScore: number;
  attempts: number;
  lastAttemptAt: number;
}

export type Progress = Record<string, TopicProgress>;

async function loadFromStorage(): Promise<Progress> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') return parsed as Progress;
    return {};
  } catch {
    return {};
  }
}

async function saveToStorage(progress: Progress): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadFromStorage().then((data) => {
      if (mounted) {
        setProgress(data);
        setLoaded(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const recordAttempt = useCallback(
    async (topicId: string, score: number) => {
      setProgress((prev) => {
        const prevTopic = prev[topicId];
        const next: Progress = {
          ...prev,
          [topicId]: {
            completed: (prevTopic?.completed ?? false) || score >= 0.6,
            bestScore: Math.max(prevTopic?.bestScore ?? 0, score),
            attempts: (prevTopic?.attempts ?? 0) + 1,
            lastAttemptAt: Date.now(),
          },
        };
        saveToStorage(next).catch(() => {});
        return next;
      });
    },
    [],
  );

  const reset = useCallback(async () => {
    setProgress({});
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, []);

  return { progress, loaded, recordAttempt, reset };
}
