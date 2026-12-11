/**
 * Preview switch for the article drafts (`draft: true` in content/blog).
 *
 * Drafts stay out of the blog list, the knowledge hub and the sitemap everywhere
 * (production, Netlify previews and local runs) and stay noindex. They are listed,
 * with an "Entwurf" badge, only when asked for explicitly: `SHOW_DRAFTS=1`, for
 * a local run (`SHOW_DRAFTS=1 pnpm dev`) or as an environment variable of a Netlify
 * branch deploy. The page itself stays `noindex`. Free of React and Node-only
 * APIs so vite.config.ts, scripts/prerender.ts and the app can all read it.
 */
export function previewDraftsEnabled(env: { CONTEXT?: string; SHOW_DRAFTS?: string }): boolean {
  return env.SHOW_DRAFTS === "1";
}

declare const __SHOW_DRAFTS__: boolean | undefined;

export const SHOW_DRAFTS: boolean =
  typeof __SHOW_DRAFTS__ !== "undefined"
    ? __SHOW_DRAFTS__
    : previewDraftsEnabled(typeof process !== "undefined" ? process.env : {});
