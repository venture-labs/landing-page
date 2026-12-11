import { useMemo } from "react";

/**
 * Inline version of an article cover (the SVGs in public/uploads/blog) for the blog list, so the lines can be
 * drawn on hover: every shape under the stroke group gets pathLength="1", and the CSS in styles/index.css
 * (.cover-draw) replays a quarter-second draw-in whenever the surrounding .group is hovered.
 * Returns null for anything that is not one of those SVGs, so the caller falls back to a plain <img>.
 */
const SOURCES = import.meta.glob("../../../public/uploads/blog/*.svg", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

const BY_SRC: Record<string, string> = {};
for (const [path, raw] of Object.entries(SOURCES)) {
  const name = path.split("/").pop();
  BY_SRC[`/uploads/blog/${name}`] = raw
    .replace(/<svg /, '<svg preserveAspectRatio="xMidYMid slice" aria-hidden="true" ')
    .replace(/ width="1600" height="900"/, "")
    .replace(/ role="img"/, "")
    .replace(/<(line|path|rect|circle|ellipse|polyline)\b/g, '<$1 pathLength="1"');
}

export function CoverArt({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const markup = useMemo(() => BY_SRC[src], [src]);
  if (!markup) return null;
  return <div role="img" aria-label={alt} className={`cover-draw ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: markup }} />;
}
