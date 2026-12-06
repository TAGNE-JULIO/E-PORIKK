"use client";

import { useEffect, useState } from "react";
import type { Publication, PublicationSection } from "@/lib/publications";

export function usePublishedPublications(section: PublicationSection) {
  const [publications, setPublications] = useState<Publication[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let loading = false;

    async function refresh() {
      if (loading) return;
      loading = true;
      try {
        const response = await fetch(`/api/publications?section=${section}`, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;
        const data = (await response.json()) as unknown;
        if (active) setPublications(Array.isArray(data) ? (data as Publication[]) : []);
      } catch {
        if (!controller.signal.aborted) return;
      } finally {
        loading = false;
      }
    }

    void refresh();
    const interval = window.setInterval(() => void refresh(), 5000);

    return () => {
      active = false;
      window.clearInterval(interval);
      controller.abort();
    };
  }, [section]);

  return publications;
}