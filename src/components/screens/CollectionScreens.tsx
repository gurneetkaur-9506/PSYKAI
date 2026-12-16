"use client";

import Link from "next/link";
import { useState } from "react";
import { CollectionCard } from "@/components/cards/CollectionCard";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { useLocalData } from "@/components/state/LocalDataProvider";
import { CollectionManager } from "@/components/screens/CollectionManager";
import {
  EmptyState,
  Field,
  ScreenFrame,
  ScreenHeading,
  ScreenSection,
} from "@/components/screens/ScreenPrimitives";
import { collections } from "@/data/collections";
import { resources } from "@/data/resources";

export function CollectionsScreen() {
  const { data } = useLocalData();
  const selectedCollections = collections.filter((collection) =>
    collection.topicSlugs?.some((slug) => data.interests.includes(slug)),
  );
  const hasInterestMatches =
    data.interests.length > 0 && selectedCollections.length > 0;
  const selected = selectedCollections.length
    ? selectedCollections
    : collections.slice(0, 3);

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-12 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          description="Cross-medium reading lists for a closer look at behaviour, evidence, and psychological storytelling."
          eyebrow="Editorial dossiers"
          title="Collections"
        />
        <ScreenSection
          eyebrow={hasInterestMatches ? "Based on local interests" : "Editorial selection"}
          title={hasInterestMatches ? "Selected for your interests" : "Selected for discovery"}
        >
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {selected.map((collection) => (
              <CollectionCard collection={collection} key={collection.slug} />
            ))}
          </div>
        </ScreenSection>
        <ScreenSection eyebrow="Editorial archive" title="Expert-curated collections">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {collections.map((collection) => (
              <CollectionCard
                collection={collection}
                featured={collection.featured}
                key={collection.slug}
              />
            ))}
          </div>
        </ScreenSection>
        <ScreenSection
          eyebrow="Saved in this browser"
          title="Build your own collection"
        >
          <CollectionManager />
        </ScreenSection>
      </div>
    </ScreenFrame>
  );
}

export function CuratedCollectionDetailScreen({
  slug,
}: {
  slug: string;
}) {
  const collection = collections.find((item) => item.slug === slug);
  if (!collection) return null;

  const items = resources.filter((resource) =>
    collection.resourceIds?.includes(resource.id),
  );

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-12 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          description={collection.description}
          eyebrow={`Collection ${collection.number} · Curated dossier`}
          title={collection.title}
          action={
            <Link
              className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
              href="/collections"
            >
              All collections
            </Link>
          }
        />
        <section className="grid gap-8 border-b border-outline pb-10 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              Editorial perspective
            </span>
            <p className="max-w-3xl text-body-lg leading-relaxed text-on-surface-variant">
              This collection places different formats alongside one another
              so readers can compare perspectives. The selections are sample
              editorial references, not a prescribed learning path.
            </p>
          </div>
          <div className="border border-outline bg-surface-container-low p-5">
            <h2 className="font-label text-label-sm uppercase text-on-surface-variant">
              Connected topics
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(collection.topicSlugs ?? []).map((topic) => (
                <Link
                  className="border border-outline px-3 py-2 text-body-sm text-on-surface hover:border-highlight-red"
                  href={`/topics/${topic}`}
                  key={topic}
                >
                  {topic.replaceAll("-", " ")}
                </Link>
              ))}
            </div>
          </div>
        </section>
        <ScreenSection
          eyebrow={`${items.length} curated sample resources`}
          title="In this collection"
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </ScreenSection>
        <ScreenSection title="Related collections">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {collections
              .filter((item) => item.slug !== collection.slug)
              .slice(0, 3)
              .map((item) => (
                <CollectionCard collection={item} key={item.slug} />
              ))}
          </div>
        </ScreenSection>
      </div>
    </ScreenFrame>
  );
}

export function PersonalCollectionDetailScreen({ id }: { id: string }) {
  const {
    data,
    hydrated,
    renameCollection,
    deleteCollection,
    toggleCollectionResource,
  } = useLocalData();
  const [name, setName] = useState("");
  const collection = data.collections.find((item) => item.id === id);

  if (!hydrated) {
    return (
      <ScreenFrame>
        <div className="mx-auto max-w-editorial px-6 py-20 lg:px-page-margin">
          <p className="text-body-md text-on-surface-variant">Loading local collection…</p>
        </div>
      </ScreenFrame>
    );
  }

  if (!collection) {
    return (
      <ScreenFrame>
        <div className="mx-auto max-w-editorial px-6 py-12 lg:px-page-margin">
          <EmptyState
            action={
              <Link
                className="border-b border-outline pb-1 text-label-lg text-on-surface hover:border-highlight-red"
                href="/library"
              >
                Return to My Library
              </Link>
            }
            description="This personal collection is not saved in this browser."
            title="Collection not found"
          />
        </div>
      </ScreenFrame>
    );
  }

  const selectedResources = resources.filter((resource) =>
    collection.resourceIds.includes(resource.id),
  );

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-10 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          eyebrow="Personal collection · Local to this browser"
          title={collection.name}
          description={collection.description || "A collection you created in this browser."}
        />
        <form
          className="grid gap-4 border border-outline bg-surface-container-low p-5 sm:grid-cols-[1fr_auto]"
          onSubmit={(event) => {
            event.preventDefault();
            if (name.trim()) {
              renameCollection(collection.id, name);
              setName("");
            }
          }}
        >
          <Field
            id="rename-collection"
            label="Rename collection"
            onChange={setName}
            value={name}
          />
          <button
            className="h-12 self-end bg-primary px-5 text-label-lg text-on-primary hover:bg-highlight-red"
            type="submit"
          >
            Save name
          </button>
        </form>

        <ScreenSection
          eyebrow={`${selectedResources.length} saved`}
          title="Resources in this collection"
        >
          {selectedResources.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {selectedResources.map((resource) => (
                <div className="flex flex-col gap-3" key={resource.id}>
                  <ResourceCard resource={resource} />
                  <button
                    className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
                    onClick={() =>
                      toggleCollectionResource(collection.id, resource.id)
                    }
                    type="button"
                  >
                    Remove from collection
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              description="Add a sample resource below. Your personal collection stays in local browser storage."
              title="This collection is empty."
            />
          )}
        </ScreenSection>

        <ScreenSection title="Add sample resources">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resources
              .filter((resource) => !collection.resourceIds.includes(resource.id))
              .map((resource) => (
                <article
                  className="flex items-center justify-between gap-4 border border-outline bg-surface-container-low p-4"
                  key={resource.id}
                >
                  <div>
                    <h3 className="font-headline text-headline-sm text-on-surface">
                      {resource.title}
                    </h3>
                    <p className="text-body-sm text-on-surface-variant">
                      {resource.type} · {resource.creator}
                    </p>
                  </div>
                  <button
                    aria-label={`Add ${resource.title} to ${collection.name}`}
                    className="h-10 shrink-0 border border-outline px-3 text-label-lg text-on-surface hover:border-highlight-red"
                    onClick={() =>
                      toggleCollectionResource(collection.id, resource.id)
                    }
                    type="button"
                  >
                    Add
                  </button>
                </article>
              ))}
          </div>
        </ScreenSection>
        <button
          className="self-start border-b border-primary pb-1 text-label-lg text-highlight-red hover:border-highlight-red"
          onClick={() => {
            if (window.confirm(`Delete “${collection.name}” from this browser?`)) {
              deleteCollection(collection.id);
              window.location.assign("/library");
            }
          }}
          type="button"
        >
          Delete personal collection
        </button>
      </div>
    </ScreenFrame>
  );
}
