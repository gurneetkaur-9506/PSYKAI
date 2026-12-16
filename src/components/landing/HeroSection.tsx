import Image from "next/image";
import { SearchBar } from "@/components/ui/SearchBar";

const topicSuggestions = [
  { label: "Manipulation", query: "Manipulation" },
  { label: "Attraction", query: "Attraction" },
  { label: "Body Language", query: "Body Language" },
  { label: "Persuasion", query: "Persuasion" },
  { label: "Deception", query: "Deception" },
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative w-full overflow-hidden border-b border-outline bg-surface"
    >
      <div className="mx-auto grid min-h-96 max-w-editorial grid-cols-1 items-center gap-8 px-6 lg:grid-cols-12 lg:gap-0 lg:px-page-margin">
        <div className="z-10 flex flex-col gap-6 py-12 lg:col-span-6 lg:py-section">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-highlight-red" />
            <span className="font-label text-label-md uppercase text-on-surface-variant">
              The Psychology Library
            </span>
          </div>

          <h1
            className="text-balance font-display text-display-xl-mobile text-on-surface lg:text-display-xl"
            id="hero-title"
          >
            Who’s shaping your <em className="font-normal">thoughts</em>?
          </h1>

          <p className="max-w-md text-pretty text-body-lg text-on-surface-variant">
            Explore the science of influence, attraction and deception.
          </p>

          <SearchBar suggestions={topicSuggestions} variant="hero" />
        </div>

        <div className="relative flex h-80 min-h-96 items-center justify-end overflow-hidden lg:col-span-6 lg:h-full">
          <Image
            alt="Monochromatic portrait with a fragmented reflection"
            className="object-cover object-center"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            src="/assets/landing/hero.jpg"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-surface via-transparent to-surface opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface opacity-60"
          />

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
            viewBox="0 0 600 440"
          >
            <line
              stroke="#B51F26"
              strokeOpacity="0.85"
              strokeWidth="1"
              x1="255"
              x2="575"
              y1="168"
              y2="168"
            />
            <circle
              cx="255"
              cy="168"
              fill="none"
              r="14"
              stroke="#B51F26"
              strokeOpacity="0.6"
              strokeWidth="0.75"
            />
            <line
              stroke="#B51F26"
              strokeOpacity="0.45"
              strokeWidth="0.75"
              x1="255"
              x2="255"
              y1="148"
              y2="188"
            />
            <line
              stroke="#B51F26"
              strokeOpacity="0.8"
              strokeWidth="1"
              x1="468"
              x2="468"
              y1="161"
              y2="175"
            />
            <line
              stroke="#F5EFE6"
              strokeOpacity="0.35"
              strokeWidth="0.75"
              x1="210"
              x2="220"
              y1="138"
              y2="138"
            />
            <line
              stroke="#F5EFE6"
              strokeOpacity="0.35"
              strokeWidth="0.75"
              x1="210"
              x2="210"
              y1="138"
              y2="148"
            />
            <line
              stroke="#F5EFE6"
              strokeOpacity="0.3"
              strokeWidth="0.75"
              x1="295"
              x2="310"
              y1="275"
              y2="275"
            />
          </svg>

          <div className="pointer-events-none absolute right-4 top-32 flex items-center gap-3 sm:right-6 sm:top-36">
            <span className="border border-outline bg-surface px-2.5 py-0.5 font-label text-label-sm uppercase text-on-surface">
              Fig. 01 / Gaze
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
