import Image from "next/image";
import Link from "next/link";
import type { Topic } from "@/types/topic";

interface TopicCardProps {
  topic: Topic;
}

export function TopicCard({ topic }: TopicCardProps) {
  return (
    <Link
      className="group relative flex min-h-56 flex-col justify-end overflow-hidden rounded-sm border border-outline bg-surface-container p-5 transition-colors duration-state-change hover:border-highlight-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
      href={`/topics/${topic.slug}`}
    >
      {topic.image ? (
        <Image
          alt={topic.imageAlt}
          className="object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          src={topic.image}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_25%,_#292322_0%,_#191919_38%,_#090909_100%)] transition-transform duration-image-zoom group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface-container-low/80 to-transparent transition-opacity duration-state-change group-hover:opacity-70" />
      <header className="relative z-10 flex flex-col gap-1">
        <span className="font-label text-label-sm uppercase text-on-surface-variant">
          {topic.annotation}
        </span>
        <h3 className="font-headline text-headline-sm text-on-surface">
          {topic.title}
        </h3>
      </header>
    </Link>
  );
}
