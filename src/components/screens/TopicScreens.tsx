import Link from "next/link";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { TopicCard } from "@/components/cards/TopicCard";
import { ScreenFrame, ScreenHeading, ScreenSection } from "@/components/screens/ScreenPrimitives";
import { resources } from "@/data/resources";
import { topics } from "@/data/topics";
import { collections } from "@/data/collections";
import type { Topic } from "@/types/topic";

export function TopicArchiveScreen() {
  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-10 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          description="A field guide to the ideas, evidence, and questions that help us understand human behaviour."
          eyebrow="Behavioural archive"
          title="Explore the human mind"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} />
          ))}
        </div>
      </div>
    </ScreenFrame>
  );
}

export function TopicDetailScreen({ topic }: { topic: Topic }) {
  const topicResources = resources.filter((resource) =>
    resource.topics.includes(topic.slug),
  );
  const relatedTopics = topics
    .filter((item) => item.slug !== topic.slug)
    .slice(0, 4);
  const resourceGroups = [
    { title: `Books on ${topic.title}`, types: ["Book"] },
    { title: "Psychological movies & series", types: ["Film", "Series", "Anime"] },
    { title: "Scientific research", types: ["Research paper"] },
    { title: "Watch & understand", types: ["Video"] },
    { title: "Listen & discover", types: ["Podcast"] },
    { title: "Experts & researchers", types: ["Expert"] },
  ]
    .map((group) => ({
      ...group,
      resources: topicResources.filter((resource) =>
        group.types.includes(resource.type),
      ),
    }))
    .filter((group) => group.resources.length > 0);
  const relatedCollections = collections.filter((collection) =>
    collection.topicSlugs?.includes(topic.slug),
  );

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-12 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          description={topic.description}
          eyebrow={topic.annotation}
          title={topic.title}
        />
        <section className="grid gap-8 border-b border-outline pb-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Beneath the surface
            </span>
            <h2 className="max-w-3xl font-title text-headline-lg text-on-surface sm:text-display-lg">
              {topic.question ?? `What can research tell us about ${topic.title.toLowerCase()}?`}
            </h2>
            <p className="max-w-2xl text-body-lg text-on-surface-variant">
              This topic archive brings together sample books, research, films,
              and audio resources. It is an editorial starting point, not a
              diagnosis or a substitute for professional advice.
            </p>
            <Link
              className="self-start border-b border-outline pb-1 text-label-lg text-on-surface hover:border-highlight-red"
              href={`/explore?topic=${encodeURIComponent(topic.slug)}`}
            >
              Browse matching resources
            </Link>
          </div>
          <div className="flex flex-col gap-4 border border-outline bg-surface-container-low p-5">
            <h2 className="font-label text-label-sm uppercase text-on-surface-variant">
              Explore subtopics
            </h2>
            <ul className="flex flex-col divide-y divide-outline-variant">
              {(topic.subtopics ?? []).map((subtopic) => (
                <li className="py-3 text-body-md text-on-surface" key={subtopic}>
                  {subtopic}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ScreenSection
          eyebrow={`${topicResources.length} sample resources`}
          title="Essential resources"
        >
          {resourceGroups.length ? (
            <div className="flex flex-col gap-10">
              {resourceGroups.map((group) => (
                <section className="flex flex-col gap-4" key={group.title}>
                  <h3 className="font-headline text-headline-sm text-on-surface">
                    {group.title}
                  </h3>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {group.resources.map((resource) => (
                      <ResourceCard key={resource.id} resource={resource} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <p className="border border-outline bg-surface-container-low p-5 text-body-md text-on-surface-variant">
              Resources for this topic will appear here as the sample catalogue
              grows.
            </p>
          )}
        </ScreenSection>

        {relatedCollections.length ? (
          <ScreenSection title="Related collections">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedCollections.map((collection) => (
                <Link
                  className="border border-outline bg-surface-container-low p-5 transition-colors hover:border-highlight-red"
                  href={`/collections/${collection.slug}`}
                  key={collection.slug}
                >
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    Collection {collection.number}
                  </span>
                  <h3 className="mt-3 font-title text-headline-md text-on-surface">
                    {collection.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-on-surface-variant">
                    {collection.description}
                  </p>
                </Link>
              ))}
            </div>
          </ScreenSection>
        ) : null}

        <ScreenSection title="You might also be curious about">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedTopics.map((item) => (
              <TopicCard key={item.slug} topic={item} />
            ))}
          </div>
        </ScreenSection>
        <section className="flex flex-col gap-4 border border-outline bg-surface-container-low p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Continue exploring
            </span>
            <h2 className="font-headline text-headline-sm text-on-surface">
              What would you like to understand?
            </h2>
          </div>
          <Link
            className="inline-flex items-center gap-2 self-start bg-primary px-5 py-3 text-label-lg text-on-primary hover:bg-highlight-red sm:self-auto"
            href={`/assistant?q=${encodeURIComponent(topic.title)}`}
          >
            Ask PSYKAI
          </Link>
        </section>
      </div>
    </ScreenFrame>
  );
}
