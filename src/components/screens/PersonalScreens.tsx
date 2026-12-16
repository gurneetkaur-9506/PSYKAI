"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { useLocalData } from "@/components/state/LocalDataProvider";
import { CollectionManager } from "@/components/screens/CollectionManager";
import { ResourceCarousel } from "@/components/screens/ResourceCarousel";
import {
  EmptyState,
  Field,
  ScreenFrame,
  ScreenHeading,
  ScreenSection,
} from "@/components/screens/ScreenPrimitives";
import { resources } from "@/data/resources";
import { topics } from "@/data/topics";
import { formats } from "@/data/formats";
import { matchesResourceFormat } from "@/lib/catalog";

function getPreferredResources(data: ReturnType<typeof useLocalData>["data"]) {
  return resources.filter((resource) => {
    const matchesInterest =
      !data.settings.personaliseRecommendations ||
      data.interests.length === 0 ||
      resource.topics.some((topic) => data.interests.includes(topic));
    const matchesFormat =
      data.formats.length === 0 ||
      data.formats.some((format) => matchesResourceFormat(resource, format));
    const matchesContentPreferences =
      (data.preferences.includeResearch || resource.type !== "Research paper") &&
      (data.preferences.includeFiction ||
        !["Film", "Series", "Anime"].includes(resource.type)) &&
      (data.preferences.includeLongForm ||
        !["Book", "Research paper", "Article"].includes(resource.type));
    return matchesInterest && matchesFormat && matchesContentPreferences;
  });
}

export function PersonalizedHomeScreen() {
  const { data } = useLocalData();
  const picked = useMemo(
    () => getPreferredResources(data),
    [data],
  );
  const topicTitle =
    topics.find((topic) => data.interests.includes(topic.slug))?.title ??
    "behaviour";

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-12 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          eyebrow="Your personal archive · Sample recommendations"
          title={data.profile.name ? `Welcome, ${data.profile.name}.` : "A perspective shaped around you."}
          description="Recommendations below are drawn from the local sample catalogue and your browser-saved preferences."
          action={
            <Link
              className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
              href="/onboarding/interests"
            >
              Edit interests
            </Link>
          }
        />
        <ScreenSection
          eyebrow={
            data.interests.length || data.formats.length
              ? "Based on local preferences"
              : "Sample archive"
          }
          title="Start with a closer look"
        >
          {picked.length ? (
            <ResourceCarousel label="Picked for you" resources={picked} />
          ) : (
            <p className="border border-outline bg-surface-container-low p-5 text-body-md text-on-surface-variant">
              No sample resources match these preferences yet. Adjust your
              topics, formats, or recommendation settings to see more.
            </p>
          )}
        </ScreenSection>
        <ScreenSection
          eyebrow={data.interests.length ? "Based on your selected topics" : "Explore topics"}
          title={
            data.interests.length
              ? `Because you’re curious about ${topicTitle}`
              : "A few places to begin"
          }
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics
              .filter(
                (topic) =>
                  data.interests.length === 0 ||
                  data.interests.includes(topic.slug),
              )
              .slice(0, 4)
              .map((topic) => (
                <Link
                  className="border border-outline bg-surface-container-low p-5 transition-colors hover:border-highlight-red"
                  href={`/topics/${topic.slug}`}
                  key={topic.slug}
                >
                  <span className="font-label text-label-sm uppercase text-on-surface-variant">
                    {topic.annotation}
                  </span>
                  <h3 className="mt-4 font-headline text-headline-sm text-on-surface">
                    {topic.title}
                  </h3>
                  <p className="mt-2 text-body-sm text-on-surface-variant">
                    {topic.description}
                  </p>
                </Link>
              ))}
          </div>
        </ScreenSection>
        <ScreenSection title="Psychological stories on screen">
          <ResourceCarousel
            label="Psychological stories on screen"
            resources={resources.filter(
              (resource) =>
                resource.type === "Film" ||
                resource.type === "Series" ||
                resource.type === "Anime",
            )}
          />
        </ScreenSection>
        <ScreenSection title="Books and research">
          <ResourceCarousel
            label="Books and research"
            resources={resources.filter(
              (resource) =>
                resource.type === "Book" ||
                resource.type === "Research paper",
            )}
          />
        </ScreenSection>
        <ScreenSection title="Formats you selected">
          <div className="flex flex-wrap gap-3">
            {formats.map((format) => (
              <span
                className={`border px-4 py-2 text-body-sm ${
                  data.formats.includes(format.slug)
                    ? "border-highlight-red text-on-surface"
                    : "border-outline text-on-surface-variant"
                }`}
                key={format.slug}
              >
                {format.title}
              </span>
            ))}
            <Link
              className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red"
              href="/onboarding/formats"
            >
              Change formats
            </Link>
          </div>
        </ScreenSection>
        <ScreenSection title="What are you curious about?">
          <p className="text-body-md text-on-surface-variant">
            Explore sample resources by keyword or start with a topic.
          </p>
          <Link
            className="self-start border-b border-outline pb-1 text-label-lg text-on-surface hover:border-highlight-red"
            href="/assistant"
          >
            Open discovery assistant
          </Link>
        </ScreenSection>
      </div>
    </ScreenFrame>
  );
}

type LibraryTab = "bookmarks" | "favorites";

export function LibraryScreen() {
  const { data } = useLocalData();
  const [activeTab, setActiveTab] = useState<LibraryTab>("bookmarks");
  const selectedIds = activeTab === "bookmarks" ? data.bookmarks : data.favorites;
  const savedResources = resources.filter((resource) =>
    selectedIds.includes(resource.id),
  );

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-10 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          eyebrow="Personal archive · Saved in this browser"
          title="My Library"
          description="Keep bookmarks, favourites, and your own cross-medium collections together."
          action={
            <Link
              className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
              href="/explore"
            >
              Explore resources
            </Link>
          }
        />
        <div className="flex flex-wrap gap-2 border-b border-outline">
          {(["bookmarks", "favorites"] as const).map((tab) => (
            <button
              aria-pressed={activeTab === tab}
              className={`border-b-2 px-4 py-3 text-label-lg ${
                activeTab === tab
                  ? "border-highlight-red text-on-surface"
                  : "border-transparent text-on-surface-variant hover:text-on-surface"
              }`}
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
            >
              {tab === "bookmarks" ? "Bookmarks" : "Favourites"}
            </button>
          ))}
          <span className="ml-auto self-center font-label text-label-sm uppercase text-on-surface-variant">
            {savedResources.length} saved
          </span>
        </div>
        {savedResources.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {savedResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        ) : (
          <EmptyState
            action={
              <Link
                className="bg-primary px-5 py-3 text-label-lg text-on-primary hover:bg-highlight-red"
                href="/explore"
              >
                Explore the archive
              </Link>
            }
            description={
              activeTab === "bookmarks"
                ? "Bookmark a resource to keep it close. Saved items are stored only in this browser."
                : "Mark a resource as a favourite to find it quickly here."
            }
            title={activeTab === "bookmarks" ? "Your library is waiting." : "No favourites yet."}
          />
        )}
        <ScreenSection
          eyebrow={`${data.collections.length} local collections`}
          title="Your personal collections"
        >
          <CollectionManager />
        </ScreenSection>
      </div>
    </ScreenFrame>
  );
}

export function ProfileScreen() {
  const { data, hydrated, updateProfile } = useLocalData();
  const [name, setName] = useState(data.profile.name);
  const [email, setEmail] = useState(data.profile.email);
  const [biography, setBiography] = useState(data.profile.biography);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!hydrated) return;
    setName(data.profile.name);
    setEmail(data.profile.email);
    setBiography(data.profile.biography);
  }, [data.profile, hydrated]);

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateProfile({ name: name.trim(), email: email.trim(), biography: biography.trim() });
    setMessage(
      "Profile details updated locally. Persistence depends on browser storage availability.",
    );
  }

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-10 lg:py-section-lg">
        <ScreenHeading
          eyebrow="Local profile"
          title={name || "Your profile"}
          description="A private profile preview. These details stay in this browser and are not linked to an account."
          action={
            <Link
              className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red"
              href="/settings"
            >
              Account settings
            </Link>
          }
        />
        <form
          className="flex flex-col gap-5 border border-outline bg-surface-container-low p-6"
          onSubmit={saveProfile}
        >
          <Field id="profile-name" label="Name" onChange={setName} value={name} />
          <Field
            id="profile-email"
            label="Email"
            onChange={setEmail}
            type="email"
            value={email}
          />
          <label className="flex flex-col gap-2 text-label-lg text-on-surface" htmlFor="profile-bio">
            About
            <textarea
              className="min-h-28 border border-outline bg-surface px-4 py-3 text-body-md text-on-surface outline-none focus:border-highlight-red"
              id="profile-bio"
              onChange={(event) => setBiography(event.target.value)}
              value={biography}
            />
          </label>
          {message ? <p className="text-body-sm text-on-surface-variant">{message}</p> : null}
          <button className="self-start bg-primary px-5 py-3 text-label-lg text-on-primary hover:bg-highlight-red" type="submit">
            Save profile
          </button>
        </form>

        <ScreenSection title="What fascinates you">
          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <span
                className={`border px-3 py-2 text-body-sm ${
                  data.interests.includes(topic.slug)
                    ? "border-highlight-red text-on-surface"
                    : "border-outline text-on-surface-variant"
                }`}
                key={topic.slug}
              >
                {topic.title}
              </span>
            ))}
          </div>
          <Link className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red" href="/onboarding/interests">
            Edit interests
          </Link>
        </ScreenSection>
        <ScreenSection title="Preferred content formats">
          <div className="flex flex-wrap gap-2">
            {formats.map((format) => (
              <span
                className={`border px-3 py-2 text-body-sm ${
                  data.formats.includes(format.slug)
                    ? "border-highlight-red text-on-surface"
                    : "border-outline text-on-surface-variant"
                }`}
                key={format.slug}
              >
                {format.title}
              </span>
            ))}
          </div>
          <Link className="self-start border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red" href="/onboarding/formats">
            Edit formats
          </Link>
        </ScreenSection>
      </div>
    </ScreenFrame>
  );
}
