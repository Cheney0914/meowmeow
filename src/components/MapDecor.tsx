import clsx from "clsx";

/** Reusable pixel-map decorations cropped from the supplied town map sprite. */
export function MapDecor({ type, className }: { type: "mint-tree" | "pink-tree" | "fence" | "flower"; className?: string }) {
  return <i className={clsx("map-decor", `map-decor--${type}`, className)} aria-hidden />;
}
