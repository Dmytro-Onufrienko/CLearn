"use client";

import { useSyncExternalStore } from "react";

// Solved tasks are remembered in this browser until the progress sync of Gate 4.
const key = (id: string) => `clearn:solved:${id}`;
const CHANGE = "clearn:solved-change";

export function markSolved(id: string) {
  try {
    localStorage.setItem(key(id), "1");
  } catch {}
  window.dispatchEvent(new Event(CHANGE));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useSolved(id: string): boolean {
  return useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(key(id)) === "1";
      } catch {
        return false;
      }
    },
    () => false,
  );
}
