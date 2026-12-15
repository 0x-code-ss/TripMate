import { useSyncExternalStore } from "react";

let savedIds = new Set<string>();
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return savedIds;
}

export function toggleSavedPlace(id: string) {
  const next = new Set(savedIds);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  savedIds = next;
  emitChange();
}

export function useIsPlaceSaved(id: string | undefined) {
  const current = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return id ? current.has(id) : false;
}
