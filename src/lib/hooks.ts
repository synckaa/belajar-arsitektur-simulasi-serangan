import { useCallback, useEffect, useState } from 'react';

export function useStored<T>(key: string, initial: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      /* storage can be unavailable; progress simply won't persist */
    }
  }, [key, state]);

  return [state, setState];
}

export function useLessonRoute() {
  const parse = () => {
    const hash = window.location.hash;
    const match = hash.match(/^#\/l\/([\w-]+)/);
    return match ? match[1] : 'mengapa-testbed';
  };
  const [lessonId, setLessonId] = useState(parse);

  useEffect(() => {
    const onHash = () => setLessonId(parse());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((id: string) => {
    if (parse() === id) {
      setLessonId(id);
    } else {
      window.location.hash = `#/l/${id}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { lessonId, navigate };
}
