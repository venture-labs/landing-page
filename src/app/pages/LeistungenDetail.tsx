import { useEffect, useState, type CSSProperties } from "react";
import { useParams, Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Code2, Building2, Palette, Bot } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { CtaButton } from "@/app/components/ui/CtaButton";
import { PulseCheckModal } from "@/app/components/PulseCheckModal";
import { PulseLines, type PulseLinesProps } from "@/app/components/ui/PulseLines";
import { BlogTeaser } from "@/app/components/BlogTeaser";
import { DISPLAY, Reveal, SIZE_HERO, SIZE_SECTION, SectionHead, ToolCardGrid, onAccent } from "@/app/components/ToolCards";
import { useServicesData, useServiceDetail } from "@/data/content";
import type { ServiceDetail } from "@/data/de/serviceDetails";
import { useLocale } from "@/app/locale";
import { CTAS, EVENTS, PLACEMENTS, trackEvent } from "@/app/analytics";
import { BOOKING_URL } from "@/app/links";

/**
 * Service page (/:lang/leistungen/:slug). It sits between the homepage (one level up) and the blog articles
 * (one level down), so it speaks the homepage's visual language: display type, an eyebrow over every section
 * heading, rounded cards on one dark background. When the service lists `toolCards`, it shows the homepage
 * tool cards, whose examples link down to their blog articles; the blog teaser shows that service's articles.
 *
 * Order: hero · tool cards · process · case · control (extra) · blog · next step · other services.
 */

const accentColors: Record<string, string> = {
  "ai-automation": "#fda700",
  "ai-products": "#a318f8",
  "ai-experience": "#2b95f6",
  "venture-building": "#ef4444",
};

const signaturePresets: Record<string, PulseLinesProps["preset"]> = {
  "ai-automation": "automation",
  "ai-products": "products",
  "ai-experience": "experience",
  "venture-building": "venture",
};

const iconMap: Record<string, React.ReactNode> = {
  code: <Code2 size={24} strokeWidth={2.25} />,
  grid: <Building2 size={24} strokeWidth={2.25} />,
  palette: <Palette size={24} strokeWidth={2.25} />,
  bot: <Bot size={24} strokeWidth={2.25} />,
};

const SECTION = "bg-[#0e0d13] py-24";
const INNER = "mx-auto flex max-w-[1400px] flex-col gap-14 px-6 lg:px-12";

/** Card frame shared with the homepage tool and benefit tiles. */
const CARD =
  "group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[color:var(--accent)] hover:shadow-[0_24px_60px_-24px_var(--accent)]";

function CardGlow({ accent }: { accent: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ background: `radial-gradient(circle at 0% 0%, ${accent}33 0%, transparent 65%)` }}
    />
  );
}

/* ─── hero ───────────────────────────────────────────────────────────── */

function DetailHero({ detail, accent, title, onQuiz }: { detail: ServiceDetail; accent: string; title?: string; onQuiz: () => void }) {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden bg-[#0e0d13] pt-40">
      {/* Ambient light as plain radial gradients: a large blur filter is too heavy on phones. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute left-[-300px] top-[-300px] h-[1000px] w-[1000px] rounded-full"
          style={{ background: `radial-gradient(closest-side, ${accent}26, ${accent}00)` }}
        />
        <div
          className="absolute right-[-200px] top-[150px] h-[700px] w-[700px] rounded-full"
          style={{ background: `radial-gradient(closest-side, ${accent}14, ${accent}00)` }}
        />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8"
        >
          {title && (
            <span className="font-bold uppercase tracking-[0.25em]" style={{ fontSize: "var(--text-small)", color: accent }}>
              {title}
            </span>
          )}
          <h1 className={`max-w-6xl ${DISPLAY}`} style={{ fontSize: SIZE_HERO }}>
            {detail.heroHeadline}
          </h1>
          <p className="max-w-2xl font-light leading-relaxed text-white/70" style={{ fontSize: "var(--text-body)" }}>
            {detail.heroSubline}
          </p>
          <div className="flex flex-wrap gap-4">
            <CtaButton onClick={onQuiz} backgroundColor={accent} textColor={onAccent(accent) === "#fff" ? "text-white" : "text-[#14131c]"} fontSize="var(--text-body)">
              {t("leistungen.pulseCta")}
            </CtaButton>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent(EVENTS.callLinkClicked, PLACEMENTS.leistungenDetailHeroCta, CTAS.bookCall)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10"
              style={{ fontSize: "var(--text-body)" }}
            >
              {t("leistungen.detail.bookCall")}
            </a>
          </div>
          {detail.tags.length > 0 && (
            <div className="flex flex-col gap-3 pt-4">
              <span className="font-bold uppercase tracking-[0.2em] text-white/40" style={{ fontSize: "0.75rem" }}>
                {t("leistungen.detail.scope")}
              </span>
              <ul className="flex flex-wrap gap-2">
                {detail.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-medium text-white/80"
                    style={{ fontSize: "var(--text-small)" }}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>

        {/* Signature: each service reads as its own waveform. */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="py-12"
          aria-hidden
        >
          <PulseLines
            preset={signaturePresets[detail.slug] ?? "ambient"}
            accent={accent}
            intensity={0.9}
            className="h-[160px] w-full overflow-visible md:h-[220px]"
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ─── tool cards (from the homepage) ─────────────────────────────────── */

function ToolsSection({ detail, accent, reduced }: { detail: ServiceDetail; accent: string; reduced: boolean }) {
  if (detail.toolCards.length === 0 || !detail.toolsSection) return null;
  const { eyebrow, heading, intro } = detail.toolsSection;
  return (
    <section id="anwendungsfaelle" className={`${SECTION} scroll-mt-24`}>
      <div className={INNER}>
        <Reveal>
          <SectionHead eyebrow={eyebrow} heading={heading} intro={intro} eyebrowColor={accent} />
        </Reveal>
        <ToolCardGrid reduced={reduced} placement={PLACEMENTS.leistungenDetailToolCard} ids={detail.toolCards} accent={accent} />
      </div>
    </section>
  );
}

/* ─── process ────────────────────────────────────────────────────────── */

function ProcessSection({ detail, accent }: { detail: ServiceDetail; accent: string }) {
  const { t } = useTranslation();
  if (detail.process.length === 0) return null;
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <Reveal>
          <SectionHead eyebrow={t("leistungen.detail.processEyebrow")} heading={t("leistungen.detail.processHeading")} eyebrowColor={accent} />
        </Reveal>
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {detail.process.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.06} className="h-full">
              <li className={CARD} style={{ "--accent": accent } as CSSProperties}>
                <CardGlow accent={accent} />
                <span aria-hidden className="relative h-[3px] w-10 rounded-full transition-all duration-500 ease-out group-hover:w-full" style={{ backgroundColor: accent }} />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="font-bold tabular-nums tracking-[-0.04em]" style={{ color: accent, fontSize: "clamp(2.5rem, 3.5vw, 3.5rem)", lineHeight: 1 }}>
                    {step.number}
                  </span>
                  {step.phase && (
                    <span
                      className="rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em]"
                      style={{ backgroundColor: `${accent}26`, color: accent }}
                    >
                      {step.phase}
                    </span>
                  )}
                </div>
                <h3 className="relative font-bold leading-tight tracking-[-0.02em] text-white" style={{ fontSize: "var(--text-h3)" }}>
                  {step.title}
                </h3>
                <p className="relative font-light leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/85" style={{ fontSize: "var(--text-small)" }}>
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── case ───────────────────────────────────────────────────────────── */

function CaseSection({ detail, accent }: { detail: ServiceDetail; accent: string }) {
  const { t } = useTranslation();
  const { localizedPath } = useLocale();
  if (!detail.caseSlug) return null;
  const caseHref = localizedPath(`/cases/${detail.caseSlug}`);
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionHead eyebrow={t("leistungen.detail.caseEyebrow")} heading={detail.caseTitle} eyebrowColor={accent} />
          </Reveal>
          <Link
            to={localizedPath("/cases")}
            className="group inline-flex items-center gap-2 font-semibold text-white/80 transition-colors hover:text-white"
            style={{ fontSize: "var(--text-body)" }}
          >
            {t("leistungen.detail.caseAll")}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <Reveal>
          <Link
            to={caseHref}
            className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1.5 hover:border-[color:var(--accent)] lg:grid-cols-2"
            style={{ "--accent": accent } as CSSProperties}
          >
            <div className="aspect-[4/3] overflow-hidden bg-black lg:aspect-auto">
              <img
                src={detail.caseImage}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex flex-col gap-6 p-8 md:p-12">
              <h3 className="font-bold leading-tight tracking-[-0.02em] text-white" style={{ fontSize: "var(--text-h2)" }}>
                {detail.caseSubtitle}
              </h3>
              <p className="font-light leading-relaxed text-white/60" style={{ fontSize: "var(--text-body)" }}>
                {detail.caseDescription}
              </p>
              {detail.caseStats.length > 0 && (
                <dl className="grid grid-cols-3 gap-3">
                  {detail.caseStats.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <dt className="order-2 font-light leading-snug text-white/60" style={{ fontSize: "var(--text-small)" }}>
                        {stat.label}
                      </dt>
                      <dd className="order-1 font-bold tracking-[-0.03em]" style={{ color: accent, fontSize: "clamp(1.5rem, 2.5vw, 2.5rem)", lineHeight: 1.1 }}>
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <span className="mt-auto inline-flex items-center gap-1 pt-2 font-semibold text-white" style={{ fontSize: "var(--text-body)" }}>
                {t("leistungen.viewCase")}
                <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── control and costs (optional extra block) ──────────────────────── */

function ExtraSection({ detail, accent }: { detail: ServiceDetail; accent: string }) {
  const { localizedPath } = useLocale();
  const extra = detail.extra;
  if (!extra) return null;
  const [intro, ...rest] = extra.paragraphs;
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <Reveal>
          <SectionHead eyebrow={extra.eyebrow || extra.heading} heading={extra.heading} intro={intro} eyebrowColor={accent} />
        </Reveal>
        {rest.map((p) => (
          <p key={p} className="-mt-6 max-w-2xl font-light leading-relaxed text-white/60" style={{ fontSize: "var(--text-body)" }}>
            {p}
          </p>
        ))}
        {extra.cards.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {extra.cards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.06} className="h-full">
                <div className={CARD} style={{ "--accent": accent } as CSSProperties}>
                  <CardGlow accent={accent} />
                  <span aria-hidden className="relative h-[3px] w-10 rounded-full transition-all duration-500 ease-out group-hover:w-full" style={{ backgroundColor: accent }} />
                  <h3 className="relative font-bold leading-tight tracking-[-0.02em] text-white" style={{ fontSize: "var(--text-h3)" }}>
                    {card.title}
                  </h3>
                  <p className="relative font-light leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/85" style={{ fontSize: "var(--text-small)" }}>
                    {card.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
        {extra.bullets.length > 0 && (
          <ul className="flex max-w-3xl flex-col gap-3">
            {extra.bullets.map((b) => (
              <li key={b} className="flex gap-3 font-light leading-relaxed text-white/80" style={{ fontSize: "var(--text-body)" }}>
                <span className="mt-[0.6em] h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} aria-hidden />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
        {extra.linkHref && (
          <Link
            to={localizedPath(extra.linkHref)}
            className="group inline-flex w-fit items-center gap-2 font-semibold text-white/80 transition-colors hover:text-white"
            style={{ fontSize: "var(--text-body)" }}
          >
            {extra.linkLabel}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" style={{ color: accent }} />
          </Link>
        )}
      </div>
    </section>
  );
}

/* ─── next step ──────────────────────────────────────────────────────── */

function NextStep({ detail, accent, onQuiz }: { detail: ServiceDetail; accent: string; onQuiz: () => void }) {
  const { t } = useTranslation();
  return (
    <section className="bg-[#0e0d13] px-6 py-24 lg:px-12">
      <Reveal className="mx-auto max-w-[1400px]">
        <div
          className="relative flex flex-col items-start gap-8 overflow-hidden rounded-3xl p-8 md:p-14"
          style={{ background: `linear-gradient(135deg, ${accent}40, ${accent}14 55%, #8129ff14)`, boxShadow: `inset 0 0 0 1px ${accent}66` }}
        >
          <span className="font-bold uppercase tracking-[0.25em] text-white/70" style={{ fontSize: "var(--text-small)" }}>
            {t("leistungen.detail.ctaEyebrow")}
          </span>
          <h2 className={`max-w-4xl ${DISPLAY}`} style={{ fontSize: SIZE_SECTION }}>
            {detail.ctaHeadline}
          </h2>
          <p className="max-w-2xl font-light leading-relaxed text-white/75" style={{ fontSize: "var(--text-body)" }}>
            {detail.ctaBody}
          </p>
          <div className="flex flex-wrap gap-4">
            <CtaButton onClick={onQuiz} backgroundColor={accent} textColor={onAccent(accent) === "#fff" ? "text-white" : "text-[#14131c]"} fontSize="var(--text-body)">
              {t("leistungen.pulseCta")}
            </CtaButton>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent(EVENTS.callLinkClicked, PLACEMENTS.leistungenDetailCta, CTAS.bookCall)}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition-all hover:bg-white/10"
              style={{ fontSize: "var(--text-body)" }}
            >
              {detail.ctaButtonLabel || t("leistungen.ctaContact")}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ─── other services ─────────────────────────────────────────────────── */

function OtherServices({ currentSlug }: { currentSlug: string }) {
  const { t } = useTranslation();
  const { localizedPath } = useLocale();
  const others = useServicesData().filter((s) => s.slug !== currentSlug);
  return (
    <section className={SECTION}>
      <div className={INNER}>
        <Reveal>
          <SectionHead eyebrow={t("leistungen.detail.otherEyebrow")} heading={t("leistungen.detail.otherHeading")} />
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {others.map((s, i) => {
            const acc = accentColors[s.slug] ?? "#8129ff";
            return (
              <Reveal key={s.slug} delay={i * 0.08} className="h-full">
                <Link to={localizedPath(`/leistungen/${s.slug}`)} className={CARD} style={{ "--accent": acc } as CSSProperties}>
                  <CardGlow accent={acc} />
                  <span
                    className="relative flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110"
                    style={{ backgroundColor: `${acc}26`, color: acc }}
                  >
                    {iconMap[s.icon]}
                  </span>
                  <h3 className="relative font-bold leading-tight tracking-[-0.02em] text-white" style={{ fontSize: "var(--text-h3)" }}>
                    {s.title}
                  </h3>
                  <p className="relative font-light leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/85" style={{ fontSize: "var(--text-small)" }}>
                    {s.description}
                  </p>
                  <span className="relative mt-auto inline-flex items-center gap-1 pt-1 font-semibold" style={{ fontSize: "var(--text-small)", color: acc }}>
                    {t("leistungen.learnMore")} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── page ───────────────────────────────────────────────────────────── */

export function LeistungenDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const { localizedPath } = useLocale();
  const detail = useServiceDetail(slug);
  const services = useServicesData();

  // Read on the client only, so the server render and the first client render agree.
  const prefersReduced = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(Boolean(prefersReduced)), [prefersReduced]);

  const [heroQuizOpen, setHeroQuizOpen] = useState(false);
  const [ctaQuizOpen, setCtaQuizOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!detail) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0e0d13] text-white">
        <div className="text-center">
          <p className="mb-4 text-white/50">{t("leistungen.notFound")}</p>
          <Link to={localizedPath("/leistungen")} className="text-[#8129ff] hover:underline">
            {t("leistungen.backToOverview")}
          </Link>
        </div>
      </div>
    );
  }

  const accent = accentColors[detail.slug] ?? "#8129ff";
  const serviceTitle = services.find((s) => s.slug === detail.slug)?.title;

  return (
    <div className="relative min-h-screen bg-[#0e0d13] text-white">
      <Navbar />
      <DetailHero detail={detail} accent={accent} title={serviceTitle} onQuiz={() => setHeroQuizOpen(true)} />
      <ToolsSection detail={detail} accent={accent} reduced={reduced} />
      <ProcessSection detail={detail} accent={accent} />
      <CaseSection detail={detail} accent={accent} />
      <ExtraSection detail={detail} accent={accent} />
      <BlogTeaser
        topicSlug={detail.slug}
        eyebrow={t("leistungen.detail.blogEyebrow")}
        heading={t("leistungen.detail.blogHeading")}
        allLabel={t("leistungen.detail.blogAll")}
        eyebrowColor={accent}
      />
      <NextStep detail={detail} accent={accent} onQuiz={() => setCtaQuizOpen(true)} />
      <OtherServices currentSlug={detail.slug} />
      <Footer />
      <PulseCheckModal open={heroQuizOpen} onOpenChange={setHeroQuizOpen} placement={PLACEMENTS.leistungenDetailHeroCta} />
      <PulseCheckModal open={ctaQuizOpen} onOpenChange={setCtaQuizOpen} placement={PLACEMENTS.leistungenDetailQuiz} />
    </div>
  );
}
