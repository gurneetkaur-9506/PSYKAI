"use client";

import { useLocalData } from "@/components/state/LocalDataProvider";
import { Icon } from "@/components/ui/Icon";

export function FavoriteButton({
  resourceId,
  resourceTitle,
}: {
  resourceId: string;
  resourceTitle: string;
}) {
  const { data, toggleFavorite } = useLocalData();
  const isFavorite = data.favorites.includes(resourceId);

  return (
    <button
      aria-label={`${isFavorite ? "Remove" : "Add"} ${resourceTitle} ${isFavorite ? "from" : "to"} favourites`}
      aria-pressed={isFavorite}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-sm border transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red ${
        isFavorite
          ? "border-highlight-red text-highlight-red"
          : "border-outline text-on-surface hover:border-highlight-red hover:text-highlight-red"
      }`}
      onClick={() => toggleFavorite(resourceId)}
      type="button"
    >
      <Icon className="h-4 w-4" filled={isFavorite} name="heart" />
    </button>
  );
}
