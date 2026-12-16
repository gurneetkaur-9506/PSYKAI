import type { SVGProps } from "react";

export type IconName =
  | "menu"
  | "close"
  | "search"
  | "arrow-forward"
  | "north-east"
  | "bookmark"
  | "heart"
  | "book"
  | "science"
  | "article"
  | "video"
  | "podcast"
  | "movie"
  | "anime"
  | "expert"
  | "psychology";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  filled?: boolean;
}

const paths: Record<IconName, React.ReactNode> = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4.2 4.2" />
    </>
  ),
  "arrow-forward": <path d="M4 12h15m-6-6 6 6-6 6" />,
  "north-east": <path d="M7 17 17 7M7 7h10v10" />,
  bookmark: <path d="M6 4.75h12v15l-6-4-6 4z" />,
  heart: (
    <path d="M20.5 8.5c0 4.2-8.5 10.1-8.5 10.1S3.5 12.7 3.5 8.5a4.3 4.3 0 0 1 8.5-1 4.3 4.3 0 0 1 8.5 1Z" />
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" />
      <path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8M8 10h8" />
    </>
  ),
  science: (
    <>
      <path d="M9 3h6M10 3v6l-5.5 9.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 9V3" />
      <path d="M7.5 16h9" />
    </>
  ),
  article: (
    <>
      <path d="M6 3.5h8l4 4V20a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
      <path d="M14 3.5v4h4M8 12h8M8 16h8" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="m10 9 5 3-5 3z" />
    </>
  ),
  podcast: (
    <>
      <circle cx="12" cy="12" r="2" />
      <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13M12 14v7" />
    </>
  ),
  movie: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 9h18M7 5l3 4m3-4 3 4m-1 2v5" />
    </>
  ),
  anime: (
    <>
      <path d="M2.5 12s3.2-6 9.5-6 9.5 6 9.5 6-3.2 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  expert: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  psychology: (
    <>
      <path d="M12 4.2a3.2 3.2 0 0 0-5.5 2.2 3.4 3.4 0 0 0-1.6 6.2 3.4 3.4 0 0 0 2.7 5.4 3.2 3.2 0 0 0 4.4 1.8z" />
      <path d="M12 4.2a3.2 3.2 0 0 1 5.5 2.2 3.4 3.4 0 0 1 1.6 6.2 3.4 3.4 0 0 1-2.7 5.4 3.2 3.2 0 0 1-4.4 1.8zM8.2 9.5a2 2 0 0 1 2 2m5.6-2a2 2 0 0 0-2 2M8.5 15a2 2 0 0 0 2-1.5m5 1.5a2 2 0 0 1-2-1.5" />
    </>
  ),
};

export function Icon({ name, filled = false, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill={filled ? "currentColor" : "none"}
      focusable="false"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
