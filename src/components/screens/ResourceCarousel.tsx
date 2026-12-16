"use client";

import { useRef } from "react";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { Icon } from "@/components/ui/Icon";
import type { Resource } from "@/types/resource";

export function ResourceCarousel({
  resources,
  label,
}: {
  resources: Resource[];
  label: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * Math.max(track.clientWidth * 0.8, 280),
      behavior: "smooth",
    });
  }

  if (resources.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end gap-2">
        <button
          aria-label={`Previous ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center border border-outline text-on-surface transition-colors hover:border-highlight-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
          onClick={() => move(-1)}
          type="button"
        >
          <span aria-hidden="true" className="text-xl">
            ←
          </span>
        </button>
        <button
          aria-label={`Next ${label}`}
          className="inline-flex h-10 w-10 items-center justify-center border border-outline text-on-surface transition-colors hover:border-highlight-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
          onClick={() => move(1)}
          type="button"
        >
          <Icon className="h-4 w-4" name="arrow-forward" />
        </button>
      </div>
      <div
        aria-label={label}
        className="grid snap-x snap-mandatory grid-flow-col auto-cols-[minmax(240px,1fr)] gap-5 overflow-x-auto overscroll-x-contain pb-2 sm:auto-cols-[minmax(280px,1fr)] lg:auto-cols-[minmax(260px,1fr)]"
        ref={trackRef}
        role="region"
        tabIndex={0}
      >
        {resources.map((resource) => (
          <div className="snap-start" key={resource.id}>
            <ResourceCard resource={resource} />
          </div>
        ))}
      </div>
    </div>
  );
}
