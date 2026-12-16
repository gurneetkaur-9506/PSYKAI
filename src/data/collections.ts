import type { Collection } from "@/types/collection";

export const collections: Collection[] = [
  {
    slug: "psychology-of-power",
    number: "01",
    title: "The Psychology of Power",
    description:
      "Machiavellian strategy, institutional authority, and the silent mechanics of status across books, cinema, and Stanford-era social experiments.",
    featured: true,
    resourceIds: ["influence", "behavioral-study-of-obedience", "social-network"],
    topicSlugs: ["social-psychology", "manipulation-influence"],
  },
  {
    slug: "why-we-fall-in-love",
    number: "02",
    title: "Why We Fall in Love",
    description:
      "Attachment theory, neurochemistry of longing, and the hidden patterns guiding romantic selection.",
    resourceIds: ["the-power-of-vulnerability", "hidden-brain"],
    topicSlugs: ["relationships", "attraction-seduction"],
  },
  {
    slug: "inside-the-criminal-mind",
    number: "03",
    title: "Inside the Criminal Mind",
    description:
      "Forensic profiling, antisocial traits, and psychological thrillers dissecting extreme human behaviour.",
    resourceIds: ["mindhunter", "monster", "behavioral-study-of-obedience"],
    topicSlugs: ["criminal-psychology", "personality-psychology"],
  },
  {
    slug: "art-of-persuasion",
    number: "04",
    title: "The Art of Persuasion",
    description:
      "Rhetorical framing, reciprocity, and behavioural economics principles that shift consensus.",
    resourceIds: ["influence", "behavioral-study-of-obedience"],
    topicSlugs: ["manipulation-influence", "social-psychology"],
  },
  {
    slug: "science-of-deception",
    number: "05",
    title: "The Science of Deception",
    description:
      "Micro-expressions, cognitive load during fabrication, and the psychology of self-deception.",
    resourceIds: ["gone-girl", "monster"],
    topicSlugs: ["dark-psychology", "personality-psychology"],
  },
  {
    slug: "mind-and-decisions",
    number: "06",
    title: "How the Mind Makes Decisions",
    description:
      "System 1 intuition, prospect theory, and invisible anchors shaping everyday judgment.",
    resourceIds: ["judgment-under-uncertainty", "influence"],
    topicSlugs: ["cognitive-biases"],
  },
  {
    slug: "hidden-side-of-human-nature",
    number: "07",
    title: "The Hidden Side of Human Nature",
    description:
      "Jungian shadow work, bystander apathy, and the unspoken impulses beneath polite society.",
    resourceIds: ["social-network", "hidden-brain"],
    topicSlugs: ["social-psychology", "personality-psychology"],
  },
];
