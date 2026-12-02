import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Check, Lock, Phone, RefreshCw, X } from "lucide-react";
import { CTAS, EVENTS, PLACEMENTS, trackEvent } from "@/app/analytics";
import { BOOKING_URL } from "@/app/links";
import { CtaButton } from "@/app/components/ui/CtaButton";
import { PulseLines } from "@/app/components/ui/PulseLines";
import { useLeistungenData } from "@/data/content";
import type { ClusterStoryStep } from "@/data/de/leistungen";

/**
 * "How we work together": six scenes on one clickable timeline that advances by itself while the
 * section is on screen and pauses under the mouse. No scroll coupling, so no scene can be skipped
 * by a fast scroll. Under reduced motion it only moves on click.
 */

const ACCENTS = ["#2b95f6", "#8129ff", "#a318f8", "#fda700", "#fda700", "#8129ff"];

const appear = (i: number) => ({
  initial: { opacity: 0, y: 24, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.6, delay: 0.15 + i * 0.22, ease: [0.16, 1, 0.3, 1] as const },
});

const CARD = "rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-3 md:py-4 text-white text-base md:text-xl";

function Visual({ step, accent }: { step: ClusterStoryStep; accent: string }) {
  const items = step.items ?? [];
  const glow = { boxShadow: `0 0 60px ${accent}55`, borderColor: `${accent}99` };

  if (step.id === "call") {
    return (
      <div className="flex flex-col items-center gap-6">
        <motion.div {...appear(0)} className="grid h-24 w-24 md:h-32 md:w-32 place-items-center rounded-full border" style={glow}>
          <Phone className="h-10 w-10 text-white" strokeWidth={1.5} />
        </motion.div>
        <div className="flex flex-wrap justify-center gap-3">
          {items.map((item, i) => (
            <motion.span key={item} {...appear(i + 1)} className={CARD}>{item}</motion.span>
          ))}
        </div>
      </div>
    );
  }

  if (step.id === "concept" || step.id === "review") {
    const icons = step.id === "review" ? [Check, X, RefreshCw] : null;
    return (
      <ol className="mx-auto flex w-full max-w-2xl flex-col gap-3">
        {items.map((item, i) => {
          const Icon = icons?.[i];
          return (
            <motion.li key={item} {...appear(i)} className={`${CARD} flex items-center gap-4 text-left`}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full font-semibold" style={{ background: `${accent}33`, color: accent }}>
                {Icon ? <Icon size={18} /> : i + 1}
              </span>
              {item}
            </motion.li>
          );
        })}
      </ol>
    );
  }

  if (step.id === "agents") {
    return (
      <motion.div {...appear(0)} className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 rounded-3xl border border-dashed p-6 md:p-10" style={{ borderColor: `${accent}88` }}>
        <div className="grid w-full grid-cols-1 sm:grid-cols-3 gap-3">
          {items.map((item, i) => (
            <motion.div key={item} {...appear(i + 1)} className={`${CARD} text-center`} style={glow}>{item}</motion.div>
          ))}
        </div>
        <motion.p {...appear(items.length + 1)} className="flex items-center gap-3 font-semibold text-white text-lg md:text-2xl">
          <Lock size={22} style={{ color: accent }} />
          {step.note}
        </motion.p>
      </motion.div>
    );
  }

  if (step.id === "growth") {
    return (
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <motion.div
              key={item}
              {...appear(i * 1.6)}
              className={`${CARD} ${last ? "w-full max-w-xl text-center font-semibold !text-2xl md:!text-4xl !py-8" : ""}`}
              style={last ? { ...glow, background: `${accent}22` } : undefined}
            >
              {item}
            </motion.div>
          );
        })}
      </div>
    );
  }

  return null;
}

function Scene({ step, accent, index }: { step: ClusterStoryStep; accent: string; index: number }) {
  const { useCasesCtaLabel } = useLeistungenData();
  return (
    <div className="flex w-full max-w-4xl flex-col items-center gap-6 md:gap-8 text-center">
      <div className="flex flex-col items-center gap-3 md:gap-4">
        <span className="font-semibold uppercase tracking-[0.16em]" style={{ color: accent, fontSize: "0.85rem" }}>
          {index + 1} · {step.navLabel}
        </span>
        <h3 className="font-semibold text-white leading-[1.05]" style={{ fontSize: "clamp(1.9rem, 4.4vw, 4rem)" }}>
          {step.heading}
        </h3>
        <p className="max-w-2xl text-white/65 font-light leading-relaxed" style={{ fontSize: "var(--text-body)" }}>
          {step.body}
        </p>
      </div>
      <Visual step={step} accent={accent} />
      {step.id === "talk" && (
        <div className="flex justify-center">
        <CtaButton
          href={BOOKING_URL}
          backgroundColor="#8129ff"
          onClick={() => trackEvent(EVENTS.callLinkClicked, PLACEMENTS.clusterStory, CTAS.bookCall)}
        >
          {useCasesCtaLabel}
        </CtaButton>
        </div>
      )}
    </div>
  );
}

/** How long each scene stays before the timeline moves on. */
const STEP_SECONDS = 8;

export function ClusterStorySection() {
  const { clusterStory } = useLeistungenData();
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.5 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  // Decided after mount so server and first client render match.
  const [autoplay, setAutoplay] = useState(false);
  useEffect(() => setAutoplay(reducedMotion === false), [reducedMotion]);
  const steps = clusterStory.steps;
  const accent = ACCENTS[active];
  const running = inView && !paused;

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#0e0d13] px-6 py-16">
      <style>{"@keyframes cluster-step-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }"}</style>
      <PulseLines
        accent={accent}
        intensity={0.7}
        className="pointer-events-none absolute inset-x-0 top-1/4 h-[60%] w-full"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 transition-[background] duration-700"
        style={{ background: `radial-gradient(70% 55% at 50% 60%, ${accent}26, transparent 70%)` }}
      />

      <div
        className="relative mx-auto flex max-w-5xl flex-col items-center gap-6"
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 id="cluster-story-heading" className="font-semibold text-white leading-tight" style={{ fontSize: "var(--text-section)" }}>
            {clusterStory.heading}
          </h2>
          <p className="text-white/55 font-light" style={{ fontSize: "var(--text-body)" }}>
            {clusterStory.intro}
          </p>
        </div>

        <ol className="flex w-full gap-2 md:gap-3">
          {steps.map((step, i) => (
            <li key={step.id} className="flex-1 min-w-0">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-current={i === active ? "step" : undefined}
                aria-label={`${i + 1}. ${step.navLabel}`}
                className="group flex w-full cursor-pointer flex-col gap-3 py-2 text-left"
              >
                <span className="block h-1 w-full overflow-hidden rounded-full bg-white/12">
                  {i <= active && (
                    <span
                      key={`${i}-${active}`}
                      className="block h-full w-full origin-left"
                      style={{
                        background: accent,
                        animation: i === active && autoplay ? `cluster-step-fill ${STEP_SECONDS}s linear forwards` : undefined,
                        animationPlayState: running ? "running" : "paused",
                      }}
                      onAnimationEnd={() => setActive((i + 1) % steps.length)}
                    />
                  )}
                </span>
                <span
                  className={`font-semibold transition-colors group-hover:text-white ${i === active ? "text-white" : "text-white/45"}`}
                  style={{ fontSize: "var(--text-small)" }}
                >
                  {i + 1}
                  <span className="hidden md:inline"> · {step.navLabel}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>

        {/* Fixed minimum height so the page does not jump between scenes. */}
        <div className="flex w-full min-h-[640px] md:min-h-[540px] items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={steps[active].id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.35 }}
              className="flex w-full justify-center"
            >
              <Scene step={steps[active]} index={active} accent={accent} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Every scene's text stays in the HTML for crawlers and screen readers. */}
        <ol className="sr-only">
          {steps.map((step) => (
            <li key={step.id}>
              {step.heading}. {step.body} {step.items?.join(", ")} {step.note}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
