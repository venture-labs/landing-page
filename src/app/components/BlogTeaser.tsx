import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { NormalPostCard } from "@/app/pages/Blog";
import { useBlogData } from "@/data/content";
import { useLocale } from "@/app/locale";

/**
 * Three articles from the blog as crawlable links, shown on the homepage, on /leistungen and on the service
 * pages (the tool cards only link their article once opened). `topicSlug` narrows the list to one service's
 * articles, the level below that service page; the heading props replace the homepage wording.
 */
export function BlogTeaser({
  topicSlug,
  eyebrow,
  heading,
  allLabel,
  eyebrowColor = "#a318f8",
}: {
  topicSlug?: string;
  eyebrow?: string;
  heading?: string;
  allLabel?: string;
  eyebrowColor?: string;
} = {}) {
  const { t } = useTranslation();
  const { localizedPath } = useLocale();
  const all = useBlogData();
  const onTopic = topicSlug ? all.filter((p) => p.topicSlug === topicSlug) : all;
  const posts = (onTopic.length > 0 ? onTopic : all).slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <section className="bg-[#0e0d13] py-24" aria-labelledby="home-blog">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-14 px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-4xl flex-col gap-5">
            <span className="font-bold uppercase tracking-[0.25em]" style={{ fontSize: "var(--text-small)", color: eyebrowColor }}>
              {eyebrow ?? t("blog.homeTeaser.eyebrow")}
            </span>
            <h2
              id="home-blog"
              className="font-bold tracking-[-0.035em] leading-[0.98] text-white"
              style={{ fontSize: "clamp(2.5rem, 5.5vw, 5.5rem)" }}
            >
              {heading ?? t("blog.homeTeaser.heading")}
            </h2>
          </div>
          <Link
            to={localizedPath("/blog")}
            className="group inline-flex items-center gap-2 font-semibold text-white/80 transition-colors hover:text-white"
            style={{ fontSize: "var(--text-body)" }}
          >
            {allLabel ?? t("blog.homeTeaser.all")}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <NormalPostCard key={p.slug} post={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
