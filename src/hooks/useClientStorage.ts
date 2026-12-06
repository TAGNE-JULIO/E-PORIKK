"use client";

import { useSyncExternalStore } from "react";
import { readSession, readToken } from "@/lib/storage";

function subscribe() {
  return () => {};
}

export function useSessionItem(key: string) {
  return useSyncExternalStore(subscribe, () => readSession(key), () => null);
}

export function useHasAccessToken() {
  return useSyncExternalStore(subscribe, () => !!readToken(), () => false);
}
