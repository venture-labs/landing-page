import { useTranslation } from "react-i18next";
import { useReducedMotion } from "motion/react";

/**
 * "Your system, your data": graphic on the left, text on the right.
 * The picture says it in one look: the data stays inside the company, the
 * only thing that crosses the border is the system we deliver.
 */
export function DataStaysGraphic() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const purple = "#8129ff";
  const soft = "#a26bff";
  return (
    <svg
      viewBox="0 0 320 300"
      role="img"
      aria-label={t("blog.dataGraphic.alt")}
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <defs>
        <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={soft} />
        </marker>
        {/* the homepage gradient (blue, violet, amber); it keeps travelling around the system box */}
        <linearGradient id="dg-flow" gradientUnits="userSpaceOnUse" x1="193" y1="112" x2="293" y2="112">
          <stop offset="0" stopColor="#2b95f6" />
          <stop offset="0.35" stopColor="#a318f8" />
          <stop offset="0.65" stopColor="#fda700" />
          <stop offset="1" stopColor="#2b95f6" />
          {!reduceMotion && (
            <animateTransform attributeName="gradientTransform" type="rotate" from="0 243 112" to="360 243 112" dur="6s" repeatCount="indefinite" />
          )}
        </linearGradient>
      </defs>

      {/* the company: everything inside stays inside */}
      <rect x="8" y="8" width="304" height="190" rx="18" fill={purple} fillOpacity="0.1" stroke={purple} strokeOpacity="0.7" strokeWidth="1.5" />
      <text x="28" y="34" fill={soft} fontSize="11" fontWeight="700" letterSpacing="2">
        {t("blog.dataGraphic.company").toUpperCase()}
      </text>

      {/* your data (cylinder with lock) */}
      <g>
        <path d="M36 78 v52 c0 10 18 16 40 16 s40 -6 40 -16 v-52" fill="#17142e" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
        <ellipse cx="76" cy="78" rx="40" ry="14" fill="#1d1236" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
        <rect x="67" y="104" width="18" height="14" rx="3" fill={soft} />
        <path d="M70 104 v-4 a6 6 0 0 1 12 0 v4" fill="none" stroke={soft} strokeWidth="2" />
        <text x="76" y="176" textAnchor="middle" fill="#fff" fillOpacity="0.9" fontSize="12" fontWeight="600">
          {t("blog.dataGraphic.data")}
        </text>
      </g>

      {/* the system works on that data */}
      <line x1="120" y1="112" x2="196" y2="112" stroke={soft} strokeWidth="1.5" markerStart="url(#dg-arrow)" markerEnd="url(#dg-arrow)" />
      <g>
        <rect x="200" y="82" width="86" height="60" rx="12" fill={purple} fillOpacity="0.35" stroke="url(#dg-flow)" strokeWidth="2.5" style={{ filter: "drop-shadow(0 0 6px rgba(163,24,248,0.55))" }} />
        <g fill="#fff" fillOpacity="0.85">
          <rect x="216" y="98" width="16" height="12" rx="3" />
          <rect x="238" y="98" width="32" height="12" rx="3" />
          <rect x="216" y="116" width="32" height="12" rx="3" />
          <rect x="254" y="116" width="16" height="12" rx="3" />
        </g>
        <text x="243" y="72" textAnchor="middle" fill="#fff" fillOpacity="0.9" fontSize="12" fontWeight="600">
          {t("blog.dataGraphic.system")}
        </text>
      </g>

      {/* Venture Labs: delivers the system and keeps it running, takes no data */}
      <rect x="30" y="246" width="250" height="38" rx="19" fill="#1d1236" stroke="#fff" strokeOpacity="0.3" />
      <text x="155" y="270" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">
        {t("blog.dataGraphic.vendor")}
      </text>

      <line x1="208" y1="246" x2="208" y2="150" stroke={soft} strokeWidth="1.5" markerEnd="url(#dg-arrow)" />
      <text x="200" y="228" textAnchor="end" fill={soft} fontSize="10.5" fontWeight="600">
        {t("blog.dataGraphic.delivers")}
      </text>

      {/* maintenance and extension: back and forth, only through us */}
      <line x1="250" y1="246" x2="250" y2="150" stroke={soft} strokeWidth="1.5" markerStart="url(#dg-arrow)" markerEnd="url(#dg-arrow)" />
      <text x="258" y="216" fill={soft} fontSize="10.5" fontWeight="600">
        {t("blog.dataGraphic.maintain1")}
      </text>
      <text x="258" y="230" fill={soft} fontSize="10.5" fontWeight="600">
        {t("blog.dataGraphic.maintain2")}
      </text>

      <line x1="76" y1="198" x2="76" y2="246" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="76" cy="222" r="9" fill="#17142e" stroke="#fff" strokeOpacity="0.55" />
      <path d="M72 218 l8 8 M80 218 l-8 8" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />
      <text x="66" y="226" textAnchor="end" fill="#fff" fillOpacity="0.65" fontSize="10.5">
        {t("blog.dataGraphic.noData")}
      </text>
    </svg>
  );
}

export function ArticleDataSection({ id, heading, body }: { id: string; heading: string; body: string }) {
  return (
    <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 my-4">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <DataStaysGraphic />
      </div>
      <div className="flex flex-col gap-3">
        <h2 id={id} className="font-semibold text-white leading-tight scroll-mt-32" style={{ fontSize: "clamp(1.5rem, 1.2rem + 0.9vw, 1.875rem)" }}>
          {heading}
        </h2>
        <p className="text-white/70 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
          {body}
        </p>
      </div>
    </div>
  );
}
