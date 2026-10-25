"use client";

import { useEffect, useRef } from "react";
import { setRead } from "./store";

/** A lesson without "check yourself" questions counts as done once its end comes into view (no button to press). */
export function AutoRead({ topic }: { topic: string }) {
  const marker = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = marker.current;
    if (!target) return;
    const observer = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setRead(topic));
    observer.observe(target);
    return () => observer.disconnect();
  }, [topic]);
  return <div ref={marker} aria-hidden="true" />;
}
