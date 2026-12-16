import { TopicCard } from "@/components/cards/TopicCard";
import { topics } from "@/data/topics";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExploreTopics() {
  return (
    <section
      aria-labelledby="topics-title"
      className="w-full border-b border-outline bg-surface py-section-sm lg:py-section"
      id="topics"
    >
      <div className="mx-auto flex max-w-editorial flex-col gap-10 px-6 lg:px-page-margin">
        <SectionHeading
          description="Twelve disciplines mapping covert motives, emotional intelligence, cognitive blind spots, and human connection."
          eyebrow="Behavioural archive"
          id="topics-title"
          title="Explore the human mind"
        />
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} />
          ))}
        </div>
      </div>
    </section>
  );
}
