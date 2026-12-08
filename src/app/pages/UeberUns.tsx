import { useRef, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { useLocale } from "@/app/locale";
import { useAboutData, useLeistungenData } from "@/data/content";
import { CTAS, EVENTS, PLACEMENTS, trackEvent } from "@/app/analytics";

type Data = ReturnType<typeof useAboutData>;

const ACCENTS = ["#2b95f6", "#a318f8", "#fda700", "#8129ff"];
const h2 = { fontSize: "var(--text-h2)" };
const card = { fontSize: "var(--text-card)" };
const text = { fontSize: "var(--text-body)" };
const small = { fontSize: "var(--text-small)" };

function Section({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-white/8 py-24 px-6 lg:px-12 max-w-[1400px] mx-auto"
    >
      <div className="flex flex-col gap-4 max-w-2xl mb-12">
        <h2 className="font-semibold text-white" style={h2}>{title}</h2>
        {intro && <p className="text-white/60 font-light leading-relaxed" style={text}>{intro}</p>}
      </div>
      {children}
    </motion.section>
  );
}

/** Photo if the content file names one, otherwise an initials placeholder. */
function Portrait({ person, accent }: { person: Data["team"][number]; accent: string }) {
  return person.photo ? (
    <img src={person.photo} alt={`${person.name}, ${person.role}`} loading="lazy" className="w-full aspect-[4/5] object-cover" />
  ) : (
    <div
      aria-hidden
      className="w-full aspect-[4/5] flex items-center justify-center font-semibold text-white/80"
      style={{ ...h2, background: `linear-gradient(160deg, ${accent}55, ${accent}0d)` }}
    >
      {person.initials}
    </div>
  );
}

function Hero({ data }: { data: Data }) {
  return (
    <section
      className="relative pt-40 pb-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1E1C27 0%, #1E1C27 40%, #0e0d13 100%)" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-200px] right-[-150px] w-[700px] h-[600px] rounded-full bg-[#8129ff]/25 blur-[120px]" />
        <div className="absolute bottom-[-250px] left-[-150px] w-[600px] h-[450px] rounded-full bg-[#2b95f6]/15 blur-[120px]" />
      </div>
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8"
        >
          <p className="font-semibold text-[#b98cff]" style={small}>{data.heroEyebrow}</p>
          <h1 className="font-semibold text-white leading-[1.05]" style={{ fontSize: "var(--text-hero)" }}>
            {data.heroTitle}
          </h1>
          <p className="text-white/70 font-light leading-relaxed max-w-2xl" style={text}>
            {data.heroSubheading}
          </p>
        </motion.div>
        <div className="w-full max-w-sm lg:justify-self-end">
          <Portrait person={data.team[0]} accent={ACCENTS[3]} />
          <p className="mt-3 text-white/70" style={small}>
            {data.team[0].name}, {data.team[0].role}
          </p>
        </div>
      </div>
    </section>
  );
}

export function UeberUns() {
  const data = useAboutData();
  const { proofStats } = useLeistungenData();
  const { localizedPath } = useLocale();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-[#0e0d13] text-white">
      <Navbar />
      <Hero data={data} />

      <Section title={data.founder.title}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          <div className="flex flex-col gap-6">
            {data.founder.paragraphs.map((p) => (
              <p key={p} className="text-white/70 font-light leading-relaxed" style={text}>{p}</p>
            ))}
            <div className="flex flex-wrap gap-6" style={small}>
              <a href={data.founder.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#b98cff] hover:underline">LinkedIn</a>
              <a href={data.founder.website} target="_blank" rel="noopener noreferrer" className="text-[#b98cff] hover:underline">wenzelchristian.de</a>
            </div>
          </div>
          <ol className="flex flex-col">
            {data.founder.milestones.map((m) => (
              <li key={m.year} className="grid grid-cols-[5rem_1fr] gap-4 border-b border-white/10 py-4" style={text}>
                <span className="font-semibold text-[#b98cff]">{m.year}</span>
                <span className="text-white/70 font-light">{m.text}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {data.founder.stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="font-semibold leading-none" style={{ fontSize: "var(--text-hero)", color: ACCENTS[i % ACCENTS.length] }}>{stat.value}</span>
              <span className="text-white/70 font-light" style={text}>{stat.label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title={data.practiceTitle} intro={data.practiceIntro}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.practiceItems.map((item, i) => (
            <div key={item.title} className="rounded-xl border border-white/10 p-8 flex flex-col gap-4" style={{ background: `linear-gradient(180deg, ${ACCENTS[i % ACCENTS.length]}26, transparent)` }}>
              <h3 className="font-semibold" style={card}>{item.title}</h3>
              <p className="text-white/70 font-light leading-relaxed" style={text}>{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title={data.proofTitle}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {proofStats.filter((s) => s.href.startsWith("/cases/")).map((stat, i) => (
            <Link key={stat.href} to={localizedPath(stat.href)} className="group flex flex-col gap-3">
              <span className="font-semibold leading-none" style={{ fontSize: "var(--text-hero)", color: ACCENTS[i % ACCENTS.length] }}>{stat.value}</span>
              <span className="text-white/70 font-light" style={text}>{stat.label}</span>
              <span className="inline-flex items-center gap-2 text-white/50 group-hover:text-white" style={small}>
                Case {stat.source} <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section title={data.principlesTitle}>
        <ul className="flex flex-col">
          {data.principles.map((item) => (
            <li key={item.title} className="grid grid-cols-1 lg:grid-cols-2 gap-3 border-b border-white/10 py-8">
              <h3 className="font-semibold" style={card}>{item.title}</h3>
              <p className="text-white/70 font-light leading-relaxed" style={text}>{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={data.processTitle}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.processSteps.map((step, i) => (
            <div key={step.number} className="flex flex-col items-start gap-4">
              <p className="font-semibold" style={{ ...h2, color: ACCENTS[i % ACCENTS.length] }}>{step.number}</p>
              <h3 className="font-semibold" style={card}>{step.title}</h3>
              <p className="text-white/70 font-light leading-relaxed" style={text}>{step.description}</p>
              <Link to={localizedPath(step.href)} className="inline-flex items-center gap-2 text-[#b98cff] hover:underline" style={small}>
                {step.linkLabel} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        <Link to={localizedPath("/leistungen")} className="inline-flex items-center gap-2 mt-12 text-[#b98cff] hover:underline" style={text}>
          {data.servicesLabel} <ArrowRight size={18} />
        </Link>
      </Section>

      <Section title={data.faqTitle}>
        <div className="flex flex-col max-w-3xl">
          {data.faq.map((item) => (
            <details key={item.question} className="border-b border-white/10 py-6">
              <summary className="cursor-pointer font-semibold" style={text}>{item.question}</summary>
              <p className="mt-4 text-white/70 font-light leading-relaxed" style={text}>{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <section className="bg-[#1c1a27] py-20 border-t border-white/8">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <p className="text-white font-semibold max-w-xl" style={h2}>{data.cta}</p>
          <div>
            <Link
              to={localizedPath("/kontakt")}
              onClick={() => trackEvent(EVENTS.contactSent, PLACEMENTS.ueberUnsCta, CTAS.contact)}
              className="inline-flex items-center gap-2 bg-[#8129ff] hover:bg-[#a318f8] border border-[#8129ff] text-white font-semibold px-[24px] py-[11px] rounded-lg transition-all"
              style={{ fontSize: "var(--text-btn)" }}
            >
              {t("nav.contact")}
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
