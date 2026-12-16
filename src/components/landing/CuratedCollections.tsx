import { CollectionCard } from "@/components/cards/CollectionCard";
import { collections } from "@/data/collections";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CuratedCollections() {
  const featuredCollection = collections.find(
    (collection) => collection.featured,
  );
  const otherCollections = collections.filter(
    (collection) => !collection.featured,
  );

  return (
    <section
      aria-labelledby="collections-title"
      className="w-full border-b border-outline bg-surface py-section-sm lg:py-section"
      id="collections"
    >
      <div className="mx-auto flex max-w-editorial flex-col gap-10 px-6 lg:px-page-margin">
        <SectionHeading
          description="Cross-medium thematic journeys assembled by behavioural researchers and editors."
          eyebrow="Editorial dossiers"
          id="collections-title"
          title="Curated collections"
        />
        {featuredCollection ? (
          <CollectionCard collection={featuredCollection} featured />
        ) : null}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {otherCollections.map((collection) => (
            <CollectionCard collection={collection} key={collection.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
