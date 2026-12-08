"use client";

import { useCallback, useSyncExternalStore } from "react";

/** Kəşf möhürləri: brauzerdə saxlanır (hələ heç yerə göndərilmir) */
const KEY = "duyum-stamps";
const EVENT = "duyum-stamps-change";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useStamps() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const stamps: string[] = JSON.parse(raw);

  const add = useCallback((id: string) => {
    const list: string[] = JSON.parse(read());
    if (list.includes(id)) return false;
    list.push(id);
    localStorage.setItem(KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(EVENT));
    return true;
  }, []);

  const reset = useCallback(() => {
    localStorage.setItem(KEY, "[]");
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { stamps, add, reset };
}
