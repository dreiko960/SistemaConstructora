import { useCallback, useEffect, useState } from "react";

const STORAGE_PREFIX = "gestobras:dashboard:";

export type DashboardTimeRange = "7d" | "14d" | "30d" | "all";

export interface DashboardFilters {
  projectId: string | "all";
  range: DashboardTimeRange;
}

export interface WidgetState {
  collapsed: boolean;
}

export interface DashboardWidgetsState {
  kpis: WidgetState;
  timeline: WidgetState;
  tasks: WidgetState;
  documents: WidgetState;
  charts: WidgetState;
  alerts: WidgetState;
}

export const DEFAULT_FILTERS: DashboardFilters = {
  projectId: "all",
  range: "14d",
};

export const DEFAULT_WIDGETS: DashboardWidgetsState = {
  kpis: { collapsed: false },
  timeline: { collapsed: false },
  tasks: { collapsed: false },
  documents: { collapsed: false },
  charts: { collapsed: false },
  alerts: { collapsed: false },
};

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as unknown;

    // Si el estado esperado es array, devolver array y migrar objetos indexados legados.
    if (Array.isArray(fallback)) {
      if (Array.isArray(parsed)) return parsed as T;
      if (parsed && typeof parsed === "object") {
        const migrated = Object.values(parsed as Record<string, unknown>);
        return migrated as T;
      }
      return fallback;
    }

    // Para objetos, hacemos merge shallow con fallback.
    if (
      fallback !== null &&
      typeof fallback === "object" &&
      parsed !== null &&
      typeof parsed === "object" &&
      !Array.isArray(parsed)
    ) {
      return { ...(fallback as Record<string, unknown>), ...(parsed as Record<string, unknown>) } as T;
    }

    return parsed as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // Persistencia best-effort: ignoramos cuotas/errores de serialización.
  }
}

function readArray<T>(key: string): T[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeArray<T>(key: string, value: T[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function usePersistedState<T>(
  key: string,
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => readStorage<T>(key, defaultValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}

export function useDashboardFilters() {
  return usePersistedState<DashboardFilters>("filters", DEFAULT_FILTERS);
}

export function useDashboardWidgets() {
  return usePersistedState<DashboardWidgetsState>("widgets", DEFAULT_WIDGETS);
}

export function useCompletedTasks() {
  const [completed, setCompleted] = useState<string[]>(() =>
    readArray<string>("completedTasks")
  );

  useEffect(() => {
    writeArray("completedTasks", completed);
  }, [completed]);

  const toggleTask = useCallback((taskId: string) => {
    setCompleted((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  }, []);

  const isCompleted = useCallback(
    (taskId: string) => completed.includes(taskId),
    [completed]
  );

  return { completed, toggleTask, isCompleted };
}

export function rangeToDays(range: DashboardTimeRange): number | null {
  switch (range) {
    case "7d":
      return 7;
    case "14d":
      return 14;
    case "30d":
      return 30;
    case "all":
    default:
      return null;
  }
}
