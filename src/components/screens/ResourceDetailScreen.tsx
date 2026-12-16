import Link from "next/link";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { BookmarkButton } from "@/components/ui/BookmarkButton";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { Icon } from "@/components/ui/Icon";
import { ContextualAssistantPanel } from "@/components/screens/AssistantScreens";
import {
  ScreenFrame,
  ScreenHeading,
  ScreenSection,
} from "@/components/screens/ScreenPrimitives";
import { resources } from "@/data/resources";
import type { Resource } from "@/types/resource";

function isScreenResource(resource: Resource) {
  return resource.type === "Film" || resource.type === "Series" || resource.type === "Anime";
}

function resourceIcon(resource: Resource): "science" | "book" | "video" | "podcast" | "expert" | "movie" | "article" {
  switch (resource.type) {
    case "Research paper":
      return "science";
    case "Book":
      return "book";
    case "Video":
      return "video";
    case "Podcast":
      return "podcast";
    case "Expert":
      return "expert";
    case "Article":
      return "article";
    default:
      return "movie";
  }
}

export function ResourceDetailScreen({ resource }: { resource: Resource }) {
  const related = resources.filter((item) =>
    resource.relatedResourceIds?.includes(item.id),
  );
  const screenResource = isScreenResource(resource);

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-10 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-body-sm text-on-surface-variant">
          <Link className="hover:text-on-surface" href="/explore">Explore</Link>
          <span aria-hidden="true">/</span>
          {resource.topics[0] ? (
            <Link className="hover:text-on-surface" href={`/topics/${resource.topics[0]}`}>
              {resource.topics[0].replaceAll("-", " ")}
            </Link>
          ) : null}
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-on-surface">{resource.title}</span>
        </nav>

        <section className="grid gap-8 border-b border-outline pb-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)]">
          <div className="flex flex-col gap-6">
            <ScreenHeading
              eyebrow={`${resource.type} · ${resource.creator}${resource.publicationYear ? ` · ${resource.publicationYear}` : ""}`}
              title={resource.title}
              description={resource.description}
              action={
                <div className="flex gap-2">
                  <FavoriteButton resourceId={resource.id} resourceTitle={resource.title} />
                  <BookmarkButton resourceId={resource.id} resourceTitle={resource.title} />
                </div>
              }
            />
            <div className="flex flex-wrap gap-2">
              {resource.tags.map((tag) => (
                <span className="border border-outline px-3 py-1.5 text-body-sm text-on-surface-variant" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {resource.sourceUrl && !screenResource ? (
                <a
                  className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-label-lg text-on-primary hover:bg-highlight-red"
                  href={resource.sourceUrl}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  Open original source
                  <Icon className="h-4 w-4" name="north-east" />
                </a>
              ) : null}
              <Link
                className="inline-flex items-center gap-2 border border-outline px-5 py-3 text-label-lg text-on-surface hover:border-highlight-red"
                href={`/assistant/compare?left=${encodeURIComponent(resource.id)}&right=${encodeURIComponent(related[0]?.id ?? "influence")}`}
              >
                Compare resources
              </Link>
            </div>
          </div>
          <div className="flex min-h-64 flex-col items-center justify-center gap-4 border border-outline bg-[radial-gradient(ellipse_at_center,_#292322_0%,_#191919_38%,_#090909_100%)] p-6 text-center">
            <Icon className="h-10 w-10 text-on-surface-variant" name={resourceIcon(resource)} />
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {resource.type} · Editorial archive
            </span>
            <p className="max-w-sm text-body-sm text-on-surface-variant">
              No approved local cover image is available. The resource metadata
              and artwork can be replaced independently.
            </p>
          </div>
        </section>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="flex flex-col gap-12">
            <ScreenSection title={screenResource ? `The psychology behind ${resource.title}` : "Overview"}>
              <p className="max-w-3xl text-body-lg leading-relaxed text-on-surface-variant">
                {resource.psychologicalAnalysis ??
                  resource.description ??
                  "This resource is part of the PSYKAI sample archive."}
              </p>
            </ScreenSection>

            {resource.psychologicalConcepts?.length ? (
              <ScreenSection title="Key psychological concepts">
                <div className="grid gap-4 sm:grid-cols-2">
                  {resource.psychologicalConcepts.map((concept, index) => (
                    <article className="border border-outline bg-surface-container-low p-5" key={concept}>
                      <span className="font-label text-label-sm uppercase text-on-surface-variant">
                        {String(index + 1).padStart(2, "0")} / CONCEPT
                      </span>
                      <h3 className="mt-3 font-headline text-headline-sm text-on-surface">
                        {concept}
                      </h3>
                    </article>
                  ))}
                </div>
              </ScreenSection>
            ) : null}

            <ScreenSection title={screenResource ? "The science behind the story" : "Related topics"}>
              <div className="flex flex-wrap gap-2">
                {resource.topics.map((topic) => (
                  <Link
                    className="border border-outline px-4 py-2 text-body-sm text-on-surface hover:border-highlight-red"
                    href={`/topics/${topic}`}
                    key={topic}
                  >
                    {topic.replaceAll("-", " ")}
                  </Link>
                ))}
              </div>
              <p className="text-body-sm text-on-surface-variant">
                Psychological interpretation is provided as editorial context;
                fictional narratives are not diagnostic evidence.
              </p>
            </ScreenSection>

            {related.length ? (
              <ScreenSection title="Explore the same psychology in different ways">
                <div className="grid gap-5 sm:grid-cols-2">
                  {related.map((item) => (
                    <ResourceCard key={item.id} resource={item} />
                  ))}
                </div>
              </ScreenSection>
            ) : null}
          </div>
          <div className="flex flex-col gap-6">
            <ContextualAssistantPanel resource={resource} />
            <section className="border border-outline bg-surface-container-low p-5">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                Why this resource
              </span>
              <p className="mt-3 text-body-md text-on-surface">
                {resource.recommendationReason ??
                  "Selected for its connection to the topic and sample archive."}
              </p>
            </section>
          </div>
        </div>
      </div>
    </ScreenFrame>
  );
}
