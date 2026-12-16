export type FormatIcon =
  | "book"
  | "science"
  | "article"
  | "video"
  | "podcast"
  | "movie"
  | "anime"
  | "expert";

export interface ContentFormat {
  slug: string;
  title: string;
  description: string;
  icon: FormatIcon;
}
