"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { TopicCard } from "@/components/cards/TopicCard";
import { ScreenFrame, ScreenHeading, ScreenSection, EmptyState } from "@/components/screens/ScreenPrimitives";
import { topics } from "@/data/topics";
import { resources } from "@/data/resources";
import { formats } from "@/data/formats";
import { matchesResourceFormat } from "@/lib/catalog";

export function ExploreScreen({
  initialQuery = "",
  initialTopic = "",
  initialFormat = "",
}: {
  initialQuery?: string;
  initialTopic?: string;
  initialFormat?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [topic, setTopic] = useState(initialTopic);
  const [format, setFormat] = useState(initialFormat);
  const [sort, setSort] = useState("relevance");

  useEffect(() => setQuery(initialQuery), [initialQuery]);
  useEffect(() => setTopic(initialTopic), [initialTopic]);
  useEffect(() => setFormat(initialFormat), [initialFormat]);

  const filteredResources = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    const result = resources.filter((resource) => {
      const searchableText = [
        resource.title,
        resource.creator,
        resource.description,
        resource.type,
        ...resource.tags,
        ...resource.topics,
        ...(resource.psychologicalConcepts ?? []),
      ]
        .join(" ")
        .toLocaleLowerCase();
      return (
        (!search || searchableText.includes(search)) &&
        (!topic || resource.topics.includes(topic)) &&
        matchesResourceFormat(resource, format)
      );
    });

    if (sort === "title") {
      result.sort((left, right) => left.title.localeCompare(right.title));
    } else if (sort === "newest") {
      result.sort(
        (left, right) => (right.publicationYear ?? 0) - (left.publicationYear ?? 0),
      );
    }

    return result;
  }, [format, query, sort, topic]);

  function clearFilters() {
    setQuery("");
    setTopic("");
    setFormat("");
    setSort("relevance");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-12 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          description="Search a growing sample archive, then narrow it by topic or medium. The current catalogue is local sample content."
          eyebrow="Discovery archive"
          title="Explore psychology, across every medium."
        />

        <form
          className="grid gap-4 border border-outline bg-surface-container-low p-5 md:grid-cols-[minmax(0,1fr)_220px_220px_auto] md:items-end"
          onSubmit={handleSubmit}
          role="search"
        >
          <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor="explore-query">
            Search the archive
            <input
              className="h-12 border border-outline bg-surface px-4 text-body-md text-on-surface outline-none focus:border-highlight-red focus:ring-2 focus:ring-highlight-red/30"
              id="explore-query"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search titles, people, themes…"
              type="search"
              value={query}
            />
          </label>
          <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor="explore-topic">
            Topic
            <select
              className="h-12 border border-outline bg-surface px-3 text-body-md text-on-surface outline-none focus:border-highlight-red"
              id="explore-topic"
              onChange={(event) => setTopic(event.target.value)}
              value={topic}
            >
              <option value="">All topics</option>
              {topics.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor="explore-format">
            Format
            <select
              className="h-12 border border-outline bg-surface px-3 text-body-md text-on-surface outline-none focus:border-highlight-red"
              id="explore-format"
              onChange={(event) => setFormat(event.target.value)}
              value={format}
            >
              <option value="">All formats</option>
              {formats.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title}
                </option>
              ))}
            </select>
          </label>
          <button
            className="h-12 border border-outline px-5 text-label-lg text-on-surface-variant transition-colors hover:border-highlight-red hover:text-on-surface"
            onClick={clearFilters}
            type="button"
          >
            Clear
          </button>
        </form>

        <ScreenSection
          eyebrow="Browse the archive"
          title="Start with a topic"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.slice(0, 8).map((item) => (
              <TopicCard key={item.slug} topic={item} />
            ))}
          </div>
          <Link
            className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
            href="/topics"
          >
            View all topics
          </Link>
        </ScreenSection>

        <ScreenSection
          eyebrow={`${filteredResources.length} sample ${filteredResources.length === 1 ? "resource" : "resources"}`}
          title="All resources"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-body-sm text-on-surface-variant">
              Filters apply to the sample content currently included in PSYKAI.
            </p>
            <label className="flex items-center gap-3 text-label-lg text-on-surface-variant" htmlFor="explore-sort">
              Sort
              <select
                className="h-10 border border-outline bg-surface-container-low px-3 text-body-sm text-on-surface"
                id="explore-sort"
                onChange={(event) => setSort(event.target.value)}
                value={sort}
              >
                <option value="relevance">Relevance</option>
                <option value="title">Title</option>
                <option value="newest">Publication year</option>
              </select>
            </label>
          </div>
          {filteredResources.length ? (
            <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredResources.map((resource) => (
                <ResourceCard key={resource.id} resource={resource} />
              ))}
            </div>
          ) : (
            <EmptyState
              action={
                <button
                  className="border-b border-outline pb-1 text-label-lg text-on-surface hover:border-highlight-red"
                  onClick={clearFilters}
                  type="button"
                >
                  Clear filters
                </button>
              }
              description="Try a different title, topic, or format. Results come from the local sample catalogue."
              title="No resources match those filters."
            />
          )}
        </ScreenSection>
      </div>
    </ScreenFrame>
  );
}
