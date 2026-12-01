import type { TechItem } from "@/lib/content";
import { DARK_INVERT_ICONS, getInitials, getTechIconUrl } from "@/lib/tech-icons";

export function TechChip({ item }: { item: TechItem }) {
  return (
    <li className="chip tech-chip">
      {item.icon ? (
        // Local SVG icon (public/icons/tech); there's no raster benefit at 16px,
        // so a plain <img> is the right call. loading="lazy" also keeps React
        // from emitting a <link rel="preload"> for every icon.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={getTechIconUrl(item.icon)}
          alt=""
          aria-hidden="true"
          width={16}
          height={16}
          loading="lazy"
          decoding="async"
          className="tech-icon"
          data-dark-invert={DARK_INVERT_ICONS.has(item.icon) ? "true" : undefined}
        />
      ) : (
        <span className="tech-initials">{getInitials(item.name)}</span>
      )}
      <span>{item.name}</span>
    </li>
  );
}
