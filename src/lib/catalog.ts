import type { Resource } from "@/types/resource";

const resourceTypesByFormat: Record<string, Resource["type"][]> = {
  books: ["Book"],
  research: ["Research paper"],
  articles: ["Article"],
  videos: ["Video"],
  podcasts: ["Podcast"],
  movies: ["Film", "Series"],
  anime: ["Anime"],
  experts: ["Expert"],
};

export function matchesResourceFormat(resource: Resource, format: string) {
  return !format || (resourceTypesByFormat[format] ?? []).includes(resource.type);
}
