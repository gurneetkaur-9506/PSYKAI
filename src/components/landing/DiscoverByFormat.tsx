import { FormatCard } from "@/components/cards/FormatCard";
import { formats } from "@/data/formats";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function DiscoverByFormat() {
  return (
    <section
      aria-labelledby="formats-title"
      className="w-full border-b border-outline bg-surface-container-low py-section-sm lg:py-section"
      id="formats"
    >
      <div className="mx-auto flex max-w-editorial flex-col gap-8 px-6 lg:px-page-margin">
        <SectionHeading
          description="Every medium curated for psychological depth and behavioural insight."
          eyebrow="Mediums"
          id="formats-title"
          title="Discover by format"
        />
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {formats.map((format) => (
            <FormatCard format={format} key={format.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
