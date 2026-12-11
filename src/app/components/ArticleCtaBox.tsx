import { ArrowRight, Phone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BOOKING_URL } from "@/app/links";
import { CTAS, EVENTS, PLACEMENTS, trackEvent } from "@/app/analytics";

const PHONE = "+49 156778 387064";

/** Closing call-to-action of an article: book a call (primary) or phone directly (secondary). */
export function ArticleCtaBox({ id, heading, body }: { id: string; heading: string; body?: string }) {
  const { t } = useTranslation();
  return (
    <section
      aria-labelledby={id}
      className="relative overflow-hidden rounded-2xl border border-[#8129ff]/50 bg-gradient-to-br from-[#8129ff]/30 via-[#8129ff]/10 to-transparent p-8 md:p-10 my-6"
    >
      <h2 id={id} className="font-semibold text-white leading-tight scroll-mt-32" style={{ fontSize: "clamp(1.5rem, 1.2rem + 0.9vw, 1.875rem)" }}>
        {heading}
      </h2>
      {body && (
        <p className="mt-3 max-w-xl text-white/80 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
          {body}
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent(EVENTS.callLinkClicked, PLACEMENTS.blogDetailCta, CTAS.bookCall)}
          className="inline-flex items-center gap-2 rounded-full bg-[#8129ff] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#9447ff]"
        >
          {t("blog.cta.book")} <ArrowRight size={16} />
        </a>
        <a
          href={`tel:${PHONE.replace(/\s+/g, "")}`}
          onClick={() => trackEvent(EVENTS.contactSent, PLACEMENTS.blogDetailCta, CTAS.phone)}
          className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
        >
          <Phone size={16} /> {t("blog.cta.phone")}
        </a>
      </div>
    </section>
  );
}
