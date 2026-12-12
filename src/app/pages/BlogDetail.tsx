import { Fragment, useEffect, useRef, useState } from "react";
import { useParams, Link, Navigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ChevronDown, Code2, Building2, Palette, Bot } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { useLocale } from "@/app/locale";
import { postDateIso } from "@/data/postDate";
import { useBlogData, useBlogDetail, isWissenPost } from "@/data/content";
import { NormalPostCard } from "@/app/pages/Blog";
import { PulseLines } from "@/app/components/ui/PulseLines";
import { ArticleExpertSection } from "@/app/components/ArticleExpertSection";
import { PulseCheckModal } from "@/app/components/PulseCheckModal";
import type { BlogContentBlock } from "@/data/de/blog";
import { PLACEMENTS } from "@/app/analytics";
import { ArticleDataSection } from "@/app/components/ArticleDataSection";
import { ArticleCtaBox } from "@/app/components/ArticleCtaBox";
import { ArticleFlowGraphic } from "@/app/components/ArticleFlowGraphic";

const topicIcon: Record<string, React.ReactNode> = {
  "ai-automation": <Bot size={40} strokeWidth={1.5} className="text-white/80" />,
  "ai-products": <Code2 size={40} strokeWidth={1.5} className="text-white/80" />,
  "ai-experience": <Palette size={40} strokeWidth={1.5} className="text-white/80" />,
  "venture-building": <Building2 size={40} strokeWidth={1.5} className="text-white/80" />,
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[äöüß]/g, (c) => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss" })[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Consecutive "step" blocks form one group, so the cards can be numbered as one list. */
function groupBlocks(blocks: BlogContentBlock[]) {
  const groups: BlogContentBlock[][] = [];
  for (const block of blocks) {
    const last = groups[groups.length - 1];
    if (last && last[0].type === block.type && (block.type === "step" || block.type === "faq")) last.push(block);
    else groups.push([block]);
  }
  return groups;
}

const DATA_HEADINGS = ["Dein System, deine Daten", "Your system, your data"];
const AFTER_HEADINGS = ["So sieht deine Lösung danach aus", "What your solution looks like afterwards"];
const CTA_HEADINGS = ["Du willst das für deine Firma?", "Want this for your company?"];

/**
 * Two closing sections get their own layout: "your data" (graphic + text) and the
 * call-to-action box. Their paragraph is consumed by the section; the loose link
 * list after the call-to-action is dropped in favour of the box's buttons.
 */
function planBlocks(groups: BlogContentBlock[][]) {
  const skip = new Set<number>();
  const special = new Map<number, { kind: "data" | "cta" | "flow"; heading: string; body?: string }>();
  groups.forEach((g, i) => {
    const b = g[0];
    if (b.type !== "heading") return;
    const next = groups[i + 1]?.[0];
    const body = next && next.type === "paragraph" ? next.text : undefined;
    if (DATA_HEADINGS.includes(b.text) && body) {
      special.set(i, { kind: "data", heading: b.text, body });
      skip.add(i + 1);
    } else if (AFTER_HEADINGS.includes(b.text)) {
      special.set(i, { kind: "flow", heading: b.text });
    } else if (CTA_HEADINGS.includes(b.text)) {
      special.set(i, { kind: "cta", heading: b.text, body });
      if (body) skip.add(i + 1);
      for (let j = i + (body ? 2 : 1); groups[j]?.[0].type === "link"; j++) skip.add(j);
    }
  });
  return { skip, special };
}

/** One article page for both sections: /blog/:slug (blog posts) and /wissen/:slug (hub articles). */
export function BlogDetail({ section = "blog" }: { section?: "blog" | "wissen" }) {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { localizedPath, lang } = useLocale();
  const glowRef = useRef<HTMLDivElement>(null);
  const post = useBlogDetail(slug);
  const allPosts = useBlogData();
  const [quizPlacement, setQuizPlacement] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!glowRef.current) return;
    glowRef.current.style.setProperty("--gx", `${e.clientX}px`);
    glowRef.current.style.setProperty("--gy", `${e.clientY}px`);
    glowRef.current.style.opacity = "1";
  }

  // An article opened under the other section (an old preview link) goes to its own place.
  if (post && isWissenPost(post) !== (section === "wissen")) {
    return <Navigate to={localizedPath(`/${isWissenPost(post) ? "wissen" : "blog"}/${post.slug}`)} replace />;
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#0e0d13] text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 mb-4">{t("blog.notFound")}</p>
          <Link to={localizedPath(`/${section}`)} className="text-[#8129ff] hover:underline">
            {t("blog.backToOverview")}
          </Link>
        </div>
      </div>
    );
  }

  const accent = "#8129ff"; // one purple scheme for every article, whatever the topic
  // Three more blog posts under every blog article: same topic first, then the list order (newest first).
  const related =
    section === "blog"
      ? [...allPosts.filter((p) => p.slug !== post.slug && p.topicSlug === post.topicSlug), ...allPosts.filter((p) => p.slug !== post.slug && p.topicSlug !== post.topicSlug)].slice(0, 3)
      : [];
  // The main phrase of the headline (everything before the first colon) gets the colourful underline.
  const colon = post.title.indexOf(": ");
  const titleKey = colon > 0 ? post.title.slice(0, colon) : "";
  const titleRest = colon > 0 ? post.title.slice(colon) : "";
  const headings = post.content
    .filter((block) => block.type === "heading")
    .map((block) => ({ text: block.text, id: slugify(block.text) }));

  return (
    <div
      className="min-h-screen bg-[#0e0d13] text-white relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => glowRef.current && (glowRef.current.style.opacity = "0")}
    >
      <div
        ref={glowRef}
        className="pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300"
        style={{
          opacity: 0,
          background:
            "radial-gradient(600px circle at var(--gx, 50%) var(--gy, 50%), rgba(129, 41, 255, 0.08) 0%, rgba(163, 24, 248, 0.04) 40%, transparent 70%)",
        }}
        aria-hidden
      />
      <Navbar />
      {/* moving lines behind the headline, full width */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden"
        style={{ maskImage: "linear-gradient(to bottom, #000 55%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent)" }}
        aria-hidden
      >
        <PulseLines accent={accent} intensity={0.7} className="absolute left-0 top-[90px] h-[380px] w-full" />
      </div>
      <section className="relative pt-40 pb-24 px-6 lg:px-12 max-w-[1200px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          {post.draft && (
            <p
              className="mb-6 max-w-4xl rounded-lg border border-[#fda700]/40 bg-[#fda700]/10 px-4 py-3 text-[#fda700]"
              style={{ fontSize: "var(--text-small)" }}
            >
              {lang === "de"
                ? `Entwurf, noch nicht veröffentlicht: nicht ${section === "wissen" ? "im Wissensbereich" : "in der Blogübersicht"}, nicht in der Sitemap, für Suchmaschinen gesperrt.`
                : `Draft, not published yet: not in the ${section === "wissen" ? "knowledge hub" : "blog list"}, not in the sitemap, blocked for search engines.`}
            </p>
          )}
          <Link
            to={localizedPath(`/${section}`)}
            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-10"
            style={{ fontSize: "var(--text-small)" }}
          >
            <ArrowLeft size={14} />
            {section === "wissen" ? t("wissen.backToHub") : t("blog.backToOverview")}
          </Link>

          <h1
            className="font-semibold text-white leading-[110%] mb-12 max-w-4xl"
            style={{ fontSize: "var(--text-hero)" }}
          >
            {titleKey ? (
              <>
                <span className="headline-underline">{titleKey}</span>
                {titleRest}
              </>
            ) : (
              post.title
            )}
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12">
            {/* ─── sidebar ─────────────────────────────────────────── */}
            <aside className="lg:sticky lg:top-32 lg:self-start flex flex-col gap-8">
              <span
                className="font-semibold px-3 py-1 rounded-full w-fit"
                style={{ fontSize: "var(--text-small)", color: accent, backgroundColor: `${accent}1a` }}
              >
                {post.topic}
              </span>

              <p
                className="text-white/60 font-light leading-relaxed"
                style={{ fontSize: "var(--text-small)" }}
              >
                {post.excerpt}
              </p>

              <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="text-white/40 font-light text-xs uppercase tracking-wide mb-1">
                    {t("blog.publishedLabel")}
                  </p>
                  <p className="text-white/80" style={{ fontSize: "var(--text-small)" }}>
                    <time dateTime={postDateIso(post.publishedDate) || undefined}>{post.publishedDate}</time>
                  </p>
                </div>
                <div>
                  <p className="text-white/40 font-light text-xs uppercase tracking-wide mb-1">
                    {t("blog.byLabel")}
                  </p>
                  <p className="text-white/80" style={{ fontSize: "var(--text-small)" }}>
                    {post.author}
                  </p>
                </div>
                <div>
                  <p className="text-white/40 font-light text-xs uppercase tracking-wide mb-1">
                    {t("blog.readTimeLabel")}
                  </p>
                  <p className="text-white/80" style={{ fontSize: "var(--text-small)" }}>
                    {post.readTime}
                  </p>
                </div>
              </div>

              {headings.length > 0 && (
                <div className="hidden lg:flex flex-col gap-3 border-t border-white/10 pt-6">
                  <p className="text-white/40 font-light text-xs uppercase tracking-wide mb-1">
                    {t("blog.tableOfContents")}
                  </p>
                  <nav className="flex flex-col gap-2">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className="text-white/60 hover:text-white transition-colors font-light leading-snug"
                        style={{ fontSize: "var(--text-small)" }}
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              )}
            </aside>

            {/* ─── content ─────────────────────────────────────────── */}
            <div className="flex flex-col gap-8 min-w-0">
              {post.image ? (
                <div className="relative isolate w-full h-[280px] lg:h-[360px] overflow-hidden rounded-2xl">
                  <img src={post.image} alt={post.imageAlt} width={1600} height={900} className={`h-full w-full object-cover ${post.image.endsWith(".svg") ? "" : "grayscale brightness-90"}`} />
                  {/* very light purple tint over the desaturated photo */}
                  {!post.image.endsWith(".svg") && (
                    <>
                      <div className="absolute inset-0 bg-[#8129ff] opacity-[0.14] mix-blend-color" aria-hidden />
                      <div className="absolute inset-0 bg-[#8129ff]/[0.04]" aria-hidden />
                    </>
                  )}
                </div>
              ) : (
                <div
                  className="w-full h-[280px] lg:h-[360px] flex items-center justify-center"
                  style={{ background: `linear-gradient(146deg, ${accent}33 0%, ${accent}08 100%)` }}
                >
                  <div
                    className="w-20 h-20 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${accent}22`, border: `1px solid ${accent}44` }}
                  >
                    {topicIcon[post.topicSlug]}
                  </div>
                </div>
              )}


              <div className="flex flex-col gap-6 max-w-3xl">
                {(() => {
                  const groups = groupBlocks(post.content);
                  const plan = planBlocks(groups);
                  return groups.map((group, i) => {
                  if (plan.skip.has(i)) return null;
                  const sp = plan.special.get(i);
                  if (sp?.kind === "data") return <ArticleDataSection key={i} id={slugify(sp.heading)} heading={sp.heading} body={sp.body ?? ""} />;
                  if (sp?.kind === "flow")
                    return (
                      <Fragment key={i}>
                        <h2
                          id={slugify(sp.heading)}
                          className="font-semibold text-white leading-tight mt-6 -mb-3 scroll-mt-32"
                          style={{ fontSize: "clamp(1.5rem, 1.2rem + 0.9vw, 1.875rem)" }}
                        >
                          {sp.heading}
                        </h2>
                        <ArticleFlowGraphic slug={slug ?? ""} />
                      </Fragment>
                    );
                  if (sp?.kind === "cta") return <ArticleCtaBox key={i} id={slugify(sp.heading)} heading={sp.heading} body={sp.body} />;
                  const block = group[0];
                  if (block.type === "step") {
                    return (
                      <ol key={i} className="flex flex-col gap-3">
                        {group.map((step, n) => (
                          <li key={step.text} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold"
                              style={{ color: accent, backgroundColor: `${accent}1a`, fontSize: "var(--text-small)" }}
                              aria-hidden
                            >
                              {n + 1}
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-semibold text-white leading-snug" style={{ fontSize: "var(--text-body)" }}>
                                {step.text}
                              </h3>
                              <p className="mt-2 text-white/70 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
                                {step.body}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  if (block.type === "faq") {
                    return (
                      <div key={i} className="flex flex-col">
                        {group.map((f) => (
                          <details key={f.text} className="group border-t border-white/10 last:border-b py-5">
                            <summary
                              className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-white [&::-webkit-details-marker]:hidden"
                              style={{ fontSize: "var(--text-body)" }}
                            >
                              <span>{f.text}</span>
                              <ChevronDown size={20} className="mt-1 shrink-0 text-white/50 transition-transform group-open:rotate-180" aria-hidden />
                            </summary>
                            <p className="mt-4 text-white/70 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
                              {f.answer}
                            </p>
                          </details>
                        ))}
                      </div>
                    );
                  }
                  return block.type === "heading" ? (
                    <h2
                      key={i}
                      id={slugify(block.text)}
                      className="font-semibold text-white leading-tight mt-6 -mb-3 scroll-mt-32"
                      style={{ fontSize: "clamp(1.5rem, 1.2rem + 0.9vw, 1.875rem)" }}
                    >
                      {block.text}
                    </h2>
                  ) : block.type === "link" && block.href ? (
                    <Link
                      key={i}
                      to={localizedPath(block.href)}
                      className="inline-flex items-center gap-2 w-fit font-semibold underline underline-offset-4 transition-opacity hover:opacity-80"
                      style={{ color: accent, fontSize: "var(--text-body)" }}
                    >
                      {block.text} <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <Fragment key={i}>
                      <p
                        className={i === 0 ? "text-white/85 font-light leading-[1.55] my-6" : "text-white/70 font-light leading-relaxed"}
                        style={{ fontSize: i === 0 ? "24px" : "var(--text-body)" }}
                      >
                        {block.text}
                      </p>
                      {/* "Wer wir sind" sits after the intro paragraph, not before it */}
                      {i === 0 && (
                        <aside className="flex max-w-3xl flex-col gap-5 rounded-xl border border-white/10 bg-white/[0.03] p-8 sm:flex-row sm:items-start" aria-label={t("blog.intro.label")}>
                          <img
                            src="/video/christian-thumb.webp"
                            alt="Christian Wenzel"
                            width={80}
                            height={80}
                            loading="lazy"
                            className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-[#8129ff]/50"
                          />
                          <div className="flex min-w-0 flex-col gap-3">
                            <span className="font-bold uppercase tracking-[0.18em] text-[#a26bff]" style={{ fontSize: "var(--text-small)" }}>
                              {t("blog.intro.label")}
                            </span>
                            <p className="text-white/80 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
                              {t("blog.intro.text")}
                            </p>
                            <a
                              href="#article-expert"
                              className="inline-flex w-fit items-center gap-2 font-semibold text-[#a26bff] underline underline-offset-4 transition-opacity hover:opacity-80"
                              style={{ fontSize: "var(--text-body)" }}
                            >
                              {lang === "de" ? t("blog.intro.linkVideo") : t("blog.intro.linkSection")}
                              <ArrowRight size={16} />
                            </a>
                          </div>
                        </aside>
                      )}
                    </Fragment>
                  );
                  });
                })()}
              </div>
            </div>
          </div>
        </motion.div>
      </section>
      <ArticleExpertSection onQuizOpen={setQuizPlacement} />
      {related.length > 0 && (
        <section className="px-6 lg:px-12 max-w-[1200px] mx-auto pb-24" aria-labelledby="more-articles">
          <h2 id="more-articles" className="font-semibold text-white leading-tight mb-8" style={{ fontSize: "var(--text-h2)" }}>
            {t("blog.moreArticles")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p, i) => (
              <NormalPostCard key={p.slug} post={p} index={i} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link
              to={localizedPath("/blog")}
              className="inline-flex items-center gap-2 rounded-lg bg-[#8129ff] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#9447ff]"
              style={{ fontSize: "var(--text-btn)" }}
            >
              {t("blog.allPosts")} <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      )}
      <Footer />
      <PulseCheckModal
        open={quizPlacement !== null}
        onOpenChange={(open) => !open && setQuizPlacement(null)}
        placement={quizPlacement ?? PLACEMENTS.blogDetailPulse}
      />
    </div>
  );
}
