import type { ContentFormat } from "@/types/format";

export const formats: ContentFormat[] = [
  { slug: "books", title: "Books", description: "CURATED VOLUMES", icon: "book" },
  {
    slug: "research",
    title: "Research Papers",
    description: "PEER-REVIEWED",
    icon: "science",
  },
  {
    slug: "articles",
    title: "Articles",
    description: "EDITORIAL ESSAYS",
    icon: "article",
  },
  {
    slug: "videos",
    title: "Videos",
    description: "LECTURES & TALKS",
    icon: "video",
  },
  {
    slug: "podcasts",
    title: "Podcasts",
    description: "AUDIO SERIES",
    icon: "podcast",
  },
  {
    slug: "movies",
    title: "Movies",
    description: "PSYCHOLOGICAL CINEMA",
    icon: "movie",
  },
  {
    slug: "anime",
    title: "Anime",
    description: "MIND & THRILLER",
    icon: "anime",
  },
  {
    slug: "experts",
    title: "Experts",
    description: "RESEARCHERS",
    icon: "expert",
  },
];
