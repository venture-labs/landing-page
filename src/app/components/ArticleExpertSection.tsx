import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { ExplainerVideo } from "@/app/components/ExplainerVideo";
import { useLocale } from "@/app/locale";
import { PLACEMENTS } from "@/app/analytics";

/**
 * Closing block under every article: what Venture Labs does (AI automation for the mittelstand, in the
 * Check · Build · Care order), Christian's explainer video from /leistungen (German only, like there),
 * and the free Pulse Score as its own part. `onQuizOpen` opens the shared PulseCheckModal with the
 * placement of the button that was clicked.
 */
export function ArticleExpertSection({ onQuizOpen }: { onQuizOpen: (placement: string) => void }) {
  const { t } = useTranslation();
  const { localizedPath, lang } = useLocale();
  const steps = ["check", "build", "care"] as const;

  return (
    <>
      <section className="px-6 lg:px-12 max-w-[1200px] mx-auto pb-20" aria-labelledby="article-expert">
        <div className={`grid grid-cols-1 gap-10 lg:gap-14 items-center ${lang === "de" ? "lg:grid-cols-2" : ""}`}>
          <div className="flex flex-col gap-6">
            <span className="font-bold uppercase tracking-[0.18em] text-[#a26bff]" style={{ fontSize: "var(--text-small)" }}>
              {t("blog.expert.eyebrow")}
            </span>
            <h2 id="article-expert" className="scroll-mt-32 font-semibold text-white leading-tight" style={{ fontSize: "var(--text-h2)" }}>
              {t("blog.expert.heading")}
            </h2>
            <p className="text-white/70 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
              {t("blog.expert.body")}
            </p>
            <ul className="flex flex-col gap-3">
              {steps.map((s) => (
                <li key={s} className="text-white/80 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
                  <strong className="font-semibold text-white">{t(`blog.expert.steps.${s}.title`)}</strong>
                  {": "}
                  {t(`blog.expert.steps.${s}.text`)}
                </li>
              ))}
            </ul>
            <Link
              to={localizedPath("/leistungen/ai-automation")}
              className="inline-flex items-center gap-2 w-fit font-semibold text-[#a26bff] underline underline-offset-4 transition-opacity hover:opacity-80"
              style={{ fontSize: "var(--text-body)" }}
            >
              {t("blog.expert.link")} <ArrowRight size={16} />
            </Link>
          </div>
          {lang === "de" && <ExplainerVideo placement={PLACEMENTS.blogDetailVideo} onQuizOpen={() => onQuizOpen(PLACEMENTS.videoEndQuiz)} />}
        </div>
      </section>

      <section className="px-6 lg:px-12 max-w-[1200px] mx-auto pb-24" aria-labelledby="article-pulse">
        <div
          className="flex flex-col gap-8 rounded-2xl border border-white/10 p-8 lg:flex-row lg:items-center lg:justify-between lg:p-12"
          style={{ background: "linear-gradient(135deg, rgba(43,149,246,0.10) 0%, rgba(163,24,248,0.10) 50%, rgba(253,167,0,0.08) 100%)" }}
        >
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 id="article-pulse" className="font-semibold text-white leading-tight" style={{ fontSize: "var(--text-h2)" }}>
              {t("blog.pulse.heading")}
            </h2>
            <p className="text-white/70 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
              {t("blog.pulse.body")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onQuizOpen(PLACEMENTS.blogDetailPulse)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-white px-6 py-3 font-semibold text-[#1E1C27] transition-transform hover:scale-[1.02] lg:self-auto"
            style={{ fontSize: "var(--text-btn)" }}
          >
            {t("leistungen.pulseCta")}
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </>
  );
}
