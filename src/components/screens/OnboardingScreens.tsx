"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { topics } from "@/data/topics";
import { formats } from "@/data/formats";
import { useLocalData } from "@/components/state/LocalDataProvider";
import { Notice, ScreenFrame, ScreenHeading } from "@/components/screens/ScreenPrimitives";

function ChoiceCard({
  title,
  description,
  selected,
  onClick,
}: {
  title: string;
  description: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={selected}
      className={`flex min-h-32 flex-col items-start justify-between gap-5 border p-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red ${
        selected
          ? "border-highlight-red bg-surface-container"
          : "border-outline bg-surface-container-low hover:border-highlight-red"
      }`}
      onClick={onClick}
      type="button"
    >
      <span className="font-headline text-headline-sm text-on-surface">
        {title}
      </span>
      <span className="text-body-sm text-on-surface-variant">{description}</span>
      <span className="font-label text-label-sm uppercase text-highlight-red">
        {selected ? "Selected" : "Select"}
      </span>
    </button>
  );
}

export function InterestSelectionScreen() {
  const router = useRouter();
  const { data, hydrated, setInterests } = useLocalData();
  const [selected, setSelected] = useState(data.interests);
  const [error, setError] = useState("");

  useEffect(() => {
    if (hydrated) {
      setSelected((current) =>
        Array.from(new Set([...data.interests, ...current])),
      );
    }
  }, [data.interests, hydrated]);

  function toggle(slug: string) {
    setSelected((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
    setError("");
  }

  function continueToFormats() {
    if (selected.length === 0) {
      setError("Select at least one topic, or choose “Skip for now”.");
      return;
    }
    setInterests(selected);
    router.push("/onboarding/formats");
  }

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-8 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          eyebrow="Personalise discovery · 01 / 02"
          title="What fascinates you about the human mind?"
          description="Choose topics to shape the sample recommendations on your home page. You can change these selections later."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <ChoiceCard
              description={topic.annotation}
              key={topic.slug}
              onClick={() => toggle(topic.slug)}
              selected={selected.includes(topic.slug)}
              title={topic.title}
            />
          ))}
        </div>
        {error ? <Notice tone="warning">{error}</Notice> : null}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline pt-6">
          <button
            className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
            onClick={() => {
              setInterests([]);
              router.push("/onboarding/formats");
            }}
            type="button"
          >
            Skip for now
          </button>
          <button
            className="bg-primary px-6 py-3 text-label-lg text-on-primary hover:bg-highlight-red"
            onClick={continueToFormats}
            type="button"
          >
            Continue to formats
          </button>
        </div>
      </div>
    </ScreenFrame>
  );
}

export function FormatSelectionScreen() {
  const router = useRouter();
  const { data, hydrated, setFormats } = useLocalData();
  const [selected, setSelected] = useState(data.formats);

  useEffect(() => {
    if (hydrated) {
      setSelected((current) =>
        Array.from(new Set([...data.formats, ...current])),
      );
    }
  }, [data.formats, hydrated]);

  function toggle(slug: string) {
    setSelected((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug],
    );
  }

  function finish() {
    setFormats(selected);
    router.push("/home");
  }

  return (
    <ScreenFrame>
      <div className="mx-auto flex max-w-editorial flex-col gap-8 px-6 py-10 lg:px-page-margin lg:py-section-lg">
        <ScreenHeading
          eyebrow="Personalise discovery · 02 / 02"
          title="How do you like to explore?"
          description="Select the formats you want to see more often. This preference is saved locally in this browser."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map((format) => (
            <ChoiceCard
              description={format.description}
              key={format.slug}
              onClick={() => toggle(format.slug)}
              selected={selected.includes(format.slug)}
              title={format.title}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-outline pt-6">
          <button
            className="border-b border-outline pb-1 text-label-lg text-on-surface-variant hover:border-highlight-red hover:text-on-surface"
            onClick={() => {
              setFormats([]);
              router.push("/home");
            }}
            type="button"
          >
            Skip for now
          </button>
          <button
            className="bg-primary px-6 py-3 text-label-lg text-on-primary hover:bg-highlight-red"
            onClick={finish}
            type="button"
          >
            Save preferences
          </button>
        </div>
      </div>
    </ScreenFrame>
  );
}
