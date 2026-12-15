"use client";

import { useEffect, useState } from "react";
import { formatVisits, loadVisits } from "@/lib/visits";

/** Public visitor count. Renders nothing until the count has loaded, and nothing at all if it can't load. */
export default function VisitCounter({ className = "" }: { className?: string }) {
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    loadVisits((n) => {
      if (active) setVisits(n);
    });
    return () => {
      active = false;
    };
  }, []);

  if (visits === null) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 uppercase tabular-nums animate-fade-in motion-reduce:animate-none ${className}`}
    >
      <span aria-hidden="true" className="w-1 h-1 rounded-full bg-accent/70" />
      {formatVisits(visits)}
    </span>
  );
}