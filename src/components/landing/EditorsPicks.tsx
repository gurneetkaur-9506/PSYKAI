import Link from "next/link";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { resources } from "@/data/resources";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EditorsPicks() {
  return (
    <section
      aria-labelledby="editors-picks-title"
      className="w-full border-b border-outline bg-surface py-section-sm lg:py-section"
      id="explore"
    >
      <div className="mx-auto flex max-w-editorial flex-col gap-8 px-6 lg:px-page-margin">
        <SectionHeading
          action={
            <Link
              className="inline-flex items-center gap-1.5 self-start border-b border-transparent pb-0.5 text-label-lg text-on-surface-variant transition-colors hover:border-highlight-red hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red md:self-auto"
              href="/explore"
            >
              View all
              <Icon className="h-4 w-4" name="north-east" />
            </Link>
          }
          id="editors-picks-title"
          title="Editor’s picks"
        />
        <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {resources.slice(0, 4).map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      </div>
    </section>
  );
}
