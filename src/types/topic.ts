export interface Topic {
  slug: string;
  title: string;
  annotation: string;
  image: string | null;
  imageAlt: string;
  description?: string;
  question?: string;
  subtopics?: string[];
}
