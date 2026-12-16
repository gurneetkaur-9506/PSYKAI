"use client";

import { useLocalData } from "@/components/state/LocalDataProvider";
import { Icon } from "@/components/ui/Icon";

interface BookmarkButtonProps {
  resourceId: string;
  resourceTitle: string;
}

export function BookmarkButton({
  resourceId,
  resourceTitle,
}: BookmarkButtonProps) {
  const { data, toggleBookmark } = useLocalData();
  const isBookmarked = data.bookmarks.includes(resourceId);

  return (
    <button
      aria-label={`${isBookmarked ? "Remove bookmark for" : "Bookmark"} ${resourceTitle}`}
      aria-pressed={isBookmarked}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red ${
        isBookmarked
          ? "border-highlight-red text-highlight-red"
          : "border-outline text-on-surface hover:border-highlight-red hover:text-highlight-red"
      }`}
      onClick={() => toggleBookmark(resourceId)}
      type="button"
    >
      <Icon className="h-4 w-4" filled={isBookmarked} name="bookmark" />
    </button>
  );
}
