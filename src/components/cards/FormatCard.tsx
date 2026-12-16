import Link from "next/link";
import type { ContentFormat } from "@/types/format";
import { Icon } from "@/components/ui/Icon";

interface FormatCardProps {
  format: ContentFormat;
}

export function FormatCard({ format }: FormatCardProps) {
  const query = new URLSearchParams({ format: format.slug }).toString();

  return (
    <Link
      className="group flex items-center justify-between rounded-sm border border-outline bg-surface p-5 transition-colors duration-state-change hover:border-highlight-red hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight-red"
      href={`/explore?${query}`}
    >
      <div className="flex items-center gap-3.5">
        <Icon
          className="h-7 w-7 text-highlight-red"
          name={format.icon}
        />
        <div>
          <h3 className="font-body text-title-md text-on-surface">
            {format.title}
          </h3>
          <p className="font-label text-label-sm uppercase text-on-surface-variant">
            {format.description}
          </p>
        </div>
      </div>
      <Icon
        className="h-4 w-4 text-on-surface-variant transition-colors group-hover:text-on-surface"
        name="north-east"
      />
    </Link>
  );
}
