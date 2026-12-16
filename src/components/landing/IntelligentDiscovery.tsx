import { SearchBar } from "@/components/ui/SearchBar";

const questions = [
  {
    label: "Micro-expressions & concealed emotion",
    query: "How do micro-expressions reveal concealed emotion?",
  },
  {
    label: "Unreliable narrators in cinema & anime",
    query: "Films and anime exploring unreliable narrators",
  },
  {
    label: "Conformity & social pressure",
    query: "Research on conformity and social pressure",
  },
];

export function IntelligentDiscovery() {
  return (
    <section
      aria-labelledby="discovery-title"
      className="w-full border-b border-outline bg-surface-container-low py-section lg:py-section-lg"
      id="discovery"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-6 text-center">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-5 bg-highlight-red" />
          <span className="font-label text-label-md uppercase text-on-surface-variant">
            Intelligent discovery
          </span>
          <span aria-hidden="true" className="h-px w-5 bg-highlight-red" />
        </div>

        <h2
          className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg"
          id="discovery-title"
        >
          What are you curious about?
        </h2>

        <p className="max-w-xl text-pretty text-body-lg text-on-surface-variant">
          Discover resources that match your interests, questions and curiosity.
        </p>

        <SearchBar suggestions={questions} variant="discovery" />
      </div>
    </section>
  );
}
