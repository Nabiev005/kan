import { useCallback, useEffect, useMemo, useState } from "react";

export interface ListOps<T extends { id: string }> {
  add: (item: T) => void;
  update: (item: T) => void;
  remove: (id: string) => void;
  reset: () => void;
}

function read<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * localStorage'да сакталган тизме. Бекенд келгенде ушул хукту API'ге
 * алмаштырса, беттерге тийбей эле калат.
 */
export function useStoredList<T extends { id: string }>(
  key: string,
  seed: T[],
  onQuotaError?: () => void
): [T[], ListOps<T>] {
  const [list, setList] = useState<T[]>(() => read(key, seed));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch {
      onQuotaError?.();
    }
  }, [key, list, onQuotaError]);

  const add = useCallback((item: T) => setList((prev) => [item, ...prev]), []);
  const update = useCallback(
    (item: T) => setList((prev) => prev.map((x) => (x.id === item.id ? item : x))),
    []
  );
  const remove = useCallback(
    (id: string) => setList((prev) => prev.filter((x) => x.id !== id)),
    []
  );
  const reset = useCallback(() => setList(seed), [seed]);

  const ops = useMemo(() => ({ add, update, remove, reset }), [add, update, remove, reset]);
  return [list, ops];
}
