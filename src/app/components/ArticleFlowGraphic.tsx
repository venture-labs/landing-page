import { ArrowRight, ArrowDown, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";

type Flow = {
  name: string;
  in: { t: string; s: string };
  steps: string[];
  out: { t: string; s: string };
  human: string;
};

/**
 * "What your solution looks like afterwards": input, the system's steps and the
 * result in one row, with the hand-over to a person underneath. Texts per
 * article live in the locale files under blog.flow.<slug>.
 */
export function ArticleFlowGraphic({ slug }: { slug: string }) {
  const { t, i18n } = useTranslation();
  const key = `blog.flow.${slug}`;
  if (!i18n.exists(key)) return null;
  const flow = t(key, { returnObjects: true }) as Flow;
  const label = (k: string) => t(`blog.flow.labels.${k}`);

  const eyebrow = "font-bold uppercase tracking-[0.16em] text-[#a26bff]";
  const arrow = (
    <div className="flex items-center justify-center text-[#a26bff]" aria-hidden>
      <ArrowRight size={24} className="hidden md:block" />
      <ArrowDown size={24} className="md:hidden" />
    </div>
  );

  return (
    <figure className="my-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:p-7">
      <figcaption className="mb-5 font-semibold text-white leading-tight" style={{ fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)" }}>
        {flow.name}
      </figcaption>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.6fr)_auto_minmax(0,1fr)] md:gap-4">
        <div className="flex flex-col gap-2 rounded-xl border border-white/15 bg-white/[0.04] p-5">
          <span className={eyebrow} style={{ fontSize: "var(--text-small)" }}>{label("in")}</span>
          <strong className="text-white leading-snug" style={{ fontSize: "var(--text-body)" }}>{flow.in.t}</strong>
          <span className="text-white/65 font-light leading-snug" style={{ fontSize: "var(--text-small)" }}>{flow.in.s}</span>
        </div>
        {arrow}
        <div className="flow-system-card flex flex-col gap-3 rounded-xl bg-[#8129ff]/15 p-5">
          <span className={eyebrow} style={{ fontSize: "var(--text-small)" }}>{label("system")}</span>
          <ol className="flex flex-col gap-2.5">
            {flow.steps.map((step, n) => (
              <li key={step} className="flex items-start gap-3 text-white/90 leading-snug" style={{ fontSize: "var(--text-small)" }}>
                <span
                  className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8129ff]/40 font-semibold text-white"
                  style={{ fontSize: "12px" }}
                  aria-hidden
                >
                  {n + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        {arrow}
        <div className="flex flex-col gap-2 rounded-xl border border-white/15 bg-white/[0.04] p-5">
          <span className={eyebrow} style={{ fontSize: "var(--text-small)" }}>{label("out")}</span>
          <strong className="text-white leading-snug" style={{ fontSize: "var(--text-body)" }}>{flow.out.t}</strong>
          <span className="text-white/65 font-light leading-snug" style={{ fontSize: "var(--text-small)" }}>{flow.out.s}</span>
        </div>
      </div>
      <div className="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-white/25 px-5 py-4">
        <UserRound size={20} className="mt-0.5 shrink-0 text-[#a26bff]" aria-hidden />
        <p className="text-white/80 font-light leading-snug" style={{ fontSize: "var(--text-small)" }}>
          <strong className="font-semibold text-white">{label("human")}: </strong>
          {flow.human}
        </p>
      </div>
    </figure>
  );
}
