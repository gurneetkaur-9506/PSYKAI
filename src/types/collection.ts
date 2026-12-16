export interface Collection {
  slug: string;
  number: string;
  title: string;
  description: string;
  featured?: boolean;
  resourceIds?: string[];
  topicSlugs?: string[];
}
