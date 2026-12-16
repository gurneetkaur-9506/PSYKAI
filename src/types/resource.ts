export type ResourceType =
  | "Book"
  | "Research paper"
  | "Article"
  | "Video"
  | "Podcast"
  | "Film"
  | "Series"
  | "Anime"
  | "Expert";

export type ResourceAccessType = "Free" | "Paid" | "Subscription" | "Unknown";

export interface Resource {
  id: string;
  slug: string;
  title: string;
  description?: string;
  type: ResourceType;
  coverImage: string | null;
  creator: string;
  topics: string[];
  tags: string[];
  language?: string;
  publicationYear?: number;
  duration?: string;
  sourceUrl?: string;
  accessType: ResourceAccessType;
  psychologicalAnalysis?: string;
  psychologicalConcepts?: string[];
  relatedResourceIds?: string[];
  recommendationReason?: string;
}
