import Image from "next/image";
import Link from "next/link";
import type { Resource } from "@/types/resource";
import { BookmarkButton } from "@/components/ui/BookmarkButton";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { Icon, type IconName } from "@/components/ui/Icon";

interface ResourceCardProps {
  resource: Resource;
}

function getResourceIcon(type: Resource["type"]): IconName {
  switch (type) {
    case "Book":
      return "book";
    case "Research paper":
      return "science";
    case "Podcast":
      return "podcast";
    case "Film":
    case "Series":
    case "Anime":
      return "movie";
    case "Video":
      return "video";
    case "Expert":
      return "expert";
    case "Article":
      return "article";
  }
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const resourceHref = `/resources/${resource.slug}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-outline bg-surface-container transition-colors duration-state-change hover:border-primary">
      <Link
        aria-label={`View ${resource.title}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
        href={resourceHref}
      >
        {resource.coverImage ? (
          <Image
            alt=""
            className="object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            src={resource.coverImage}
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,_#222222_0%,_#121212_58%,_#090909_100%)] text-on-surface-variant"
          >
            <Icon className="h-10 w-10" name={getResourceIcon(resource.type)} />
            <span className="font-label text-label-sm uppercase tracking-[0.12em]">
              {resource.type}
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <header className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-px w-3 bg-highlight-red" />
              <Icon
                className="h-4 w-4 text-on-surface-variant"
                name={getResourceIcon(resource.type)}
              />
              <span className="font-label text-label-md uppercase text-on-surface-variant">
                {resource.type}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <FavoriteButton
                resourceId={resource.id}
                resourceTitle={resource.title}
              />
              <BookmarkButton
                resourceId={resource.id}
                resourceTitle={resource.title}
              />
            </div>
          </div>
          <h3 className="font-headline text-headline-sm text-on-surface">
            <Link
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
              href={resourceHref}
            >
              {resource.title}
            </Link>
          </h3>
        </header>
        <p className="text-body-sm text-on-surface-variant">{resource.creator}</p>
      </div>
    </article>
  );
}
