import Link from "next/link";
import type { Collection } from "@/types/collection";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

interface CollectionCardProps {
  collection: Collection;
  featured?: boolean;
}

export function CollectionCard({
  collection,
  featured = false,
}: CollectionCardProps) {
  if (featured) {
    return (
      <article className="group flex flex-col justify-between gap-6 rounded-sm border border-outline bg-surface-container-low p-6 transition-colors duration-state-change hover:border-highlight-red sm:p-8 lg:flex-row lg:items-center">
        <div className="flex max-w-2xl flex-col gap-3">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-px w-4 bg-highlight-red" />
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Collection {collection.number} — Featured dossier
            </span>
          </div>
          <h3 className="font-title text-display-lg-mobile text-on-surface lg:text-display-lg">
            {collection.title}
          </h3>
          <p className="text-body-md text-on-surface-variant">
            {collection.description}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 sm:justify-start sm:gap-6">
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Curated dossier
          </span>
          <Button asChild>
            <Link
              href={`/collections/${collection.slug}`}
              className="inline-flex items-center gap-2"
            >
              Open dossier
              <Icon className="h-4 w-4" name="arrow-forward" />
            </Link>
          </Button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col justify-between rounded-sm border border-outline bg-surface-container-low p-6 transition-colors duration-state-change hover:border-highlight-red">
      <header className="mb-4 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="h-px w-3 bg-highlight-red" />
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            Collection {collection.number}
          </span>
        </div>
        <h3 className="font-title text-headline-md text-on-surface">
          {collection.title}
        </h3>
      </header>
      <p className="mb-6 text-body-md text-on-surface-variant">
        {collection.description}
      </p>
      <footer className="flex items-center justify-between border-t border-outline-variant pt-4">
        <span className="font-label text-label-md uppercase text-on-surface-variant">
          Curated dossier
        </span>
        <Link
          className="inline-flex items-center gap-1.5 text-label-lg text-on-surface transition-colors hover:text-highlight-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
          href={`/collections/${collection.slug}`}
        >
          Explore
          <Icon className="h-4 w-4" name="arrow-forward" />
        </Link>
      </footer>
    </article>
  );
}
