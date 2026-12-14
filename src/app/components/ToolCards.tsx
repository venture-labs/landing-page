import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowRight,
  BellRing,
  BookOpen,
  CalendarCheck,
  CalendarClock,
  Clock,
  FileCheck,
  FileText,
  Inbox,
  MessagesSquare,
  RotateCw,
  ScanLine,
  Target,
  UserPlus,
  X,
  type LucideIcon,
} from "lucide-react";
import { useBlogData, useBlogPreviewExtras } from "@/data/content";
import { useLocale } from "@/app/locale";
import { BOOKING_URL } from "@/app/links";
import { CTAS, EVENTS, trackEvent } from "@/app/analytics";

/**
 * The tool cards and the shared visual language of the homepage, used by the homepage tool wall and by the
 * service pages (/leistungen/:slug), so both levels show the same cards. A card opens a flipped example
 * (today / with Venture Labs) that links its blog article, the next level down.
 *
 * Each card is identified by the slug of its blog article (`id`). Service pages pick their cards through
 * `toolCards` in content/services/*.md.
 */

export const PURPLE = "#8129ff";
export const BLUE = "#2b95f6";
export const VIOLET = "#a318f8";
export const AMBER = "#fda700";
export const ACCENTS = [BLUE, VIOLET, AMBER, PURPLE];

/** Display type: bolder and larger than the site's older section headings. */
export const DISPLAY = "font-bold tracking-[-0.035em] leading-[0.98] text-white";
export const SIZE_HERO = "clamp(3rem, 7vw, 7.5rem)";
export const SIZE_SECTION = "clamp(2.5rem, 5.5vw, 5.5rem)";

/** Text colour on an accent-coloured button: amber is light, so it takes dark text. */
export function onAccent(accent: string) {
  return accent === AMBER ? "#14131c" : "#fff";
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  eyebrow,
  heading,
  intro,
  eyebrowColor = VIOLET,
  id,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  eyebrowColor?: string;
  id?: string;
}) {
  return (
    <div className="flex max-w-4xl flex-col gap-5">
      <span className="font-bold uppercase tracking-[0.25em]" style={{ fontSize: "var(--text-small)", color: eyebrowColor }}>
        {eyebrow}
      </span>
      <h2 id={id} className={DISPLAY} style={{ fontSize: SIZE_SECTION }}>
        {heading}
      </h2>
      {intro && (
        <p className="max-w-2xl font-light leading-relaxed text-white/60" style={{ fontSize: "var(--text-body)" }}>
          {intro}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Copy                                                                */
/* ------------------------------------------------------------------ */

type ToolCopyItem = { id: string; name: string; benefit: string; pain: string; build: string };

const TOOLS_DE = {
  card: {
    open: "Beispiel ansehen",
    label: "Beispiel",
    before: "Heute",
    after: "Mit Venture Labs",
    cta: "Deinen Ablauf besprechen",
    article: "Mehr dazu im Blogartikel",
    close: "Schließen",
  },
  items: [
    {
      id: "belege-scannen-digitalisieren",
      name: "Belege scannen & ablegen",
      benefit: "Foto rein, Beleg landet richtig abgelegt in der Buchhaltung.",
      pain: "Du verbringst viel Zeit mit dem Scannen und Ablegen von Belegen.",
      build: "Wir bauen dir ein vollautomatisiertes System: Der Beleg kommt per Foto oder Mail rein, wird erkannt, geprüft und abgelegt. Mit Freigaben und Rechten, wer was sehen und bestätigen darf.",
    },
    {
      id: "eingangsrechnungen-pruefen-bestellung-abgleich",
      name: "Eingangsrechnungen prüfen",
      benefit: "Mit der Bestellung abgeglichen, Abweichungen markiert.",
      pain: "Jede Rechnung wird von Hand mit der Bestellung verglichen, und Abweichungen fallen erst spät auf.",
      build: "Das System gleicht Rechnung und Bestellung ab, markiert Abweichungen und legt sie deinem Team zur Freigabe vor. Nichts wird stillschweigend durchgewunken.",
    },
    {
      id: "zeiterfassung-handwerk-per-chat",
      name: "Zeiterfassung",
      benefit: "Stunden per Chat oder Sprachnachricht, direkt dem Projekt zugeordnet.",
      pain: "Stunden werden am Freitag aus dem Gedächtnis nachgetragen.",
      build: "Dein Team meldet Zeiten per Chat oder Sprachnachricht, das System ordnet sie dem richtigen Projekt zu und fragt nach, wenn etwas unklar ist. Ausgewertet wird nach deinen Regeln.",
    },
    {
      id: "urlaubsantrag-digitalisieren",
      name: "Urlaubsanträge",
      benefit: "Beantragt, geprüft, im Kalender. Ohne Formular-Pingpong.",
      pain: "Urlaubsanträge kommen per Mail, Zettel oder Chat und müssen von Hand in den Kalender.",
      build: "Antrag stellen, Vertretung und Fristen prüfen, Freigabe durch die richtige Person, Eintrag im Kalender. Rechte und Regeln so, wie sie bei euch gelten.",
    },
    {
      id: "ki-im-kundenservice-mittelstand",
      name: "Kundenkommunikation",
      benefit: "Anfragen sortiert, Antwort vorbereitet, dein Team gibt frei.",
      pain: "Anfragen stapeln sich im Postfach, und immer dieselben Antworten werden neu geschrieben.",
      build: "Das System sortiert Anfragen und bereitet eine Antwort in deinem Ton vor. Gesendet wird erst, wenn ein Mensch zustimmt.",
    },
    {
      id: "angebotserstellung-automatisieren",
      name: "Angebote",
      benefit: "Aus der Anfrage wird ein fertiger Angebotsentwurf.",
      pain: "Aus jeder Anfrage ein Angebot zu bauen, kostet jedes Mal Zeit.",
      build: "Produkt und Menge werden aus der Anfrage gelesen, der Entwurf entsteht in deinem CRM oder deiner Vorlage. Du prüfst und gibst frei.",
    },
    {
      id: "mahnwesen-automatisieren",
      name: "Mahnwesen",
      benefit: "Überfälliges erkannt, Erinnerung vorbereitet.",
      pain: "Überfällige Rechnungen fallen erst auf, wenn es schon lange her ist.",
      build: "Das System erkennt Überfälliges und bereitet die Erinnerung vor, dein Team bestätigt nur noch. Stufen und Ton legst du fest.",
    },
    {
      id: "gemeinsames-postfach-sortieren",
      name: "Postfach sortieren",
      benefit: "Jede Mail landet beim richtigen Team.",
      pain: "Im gemeinsamen Postfach weiß keiner, wer sich um welche Mail kümmert.",
      build: "Jede Mail wird erkannt und dem richtigen Team oder der richtigen Person zugeordnet, mit Hinweis auf die Dringlichkeit. Zuständigkeiten richten wir nach deinem Ablauf ein.",
    },
    {
      id: "terminvereinbarung-per-mail-automatisieren",
      name: "Termine",
      benefit: "Terminwünsche aus Mails direkt im Kalender.",
      pain: "Terminwünsche stehen in Mails, und jemand tippt sie von Hand in den Kalender.",
      build: "Das System liest den Wunsch, schlägt freie Zeiten vor und trägt den Termin nach Bestätigung ein.",
    },
    {
      id: "digitales-onboarding-neue-mitarbeitende",
      name: "Onboarding",
      benefit: "Neue im Team finden Antworten, ohne lange zu suchen.",
      pain: "Neue Kolleginnen und Kollegen suchen in Ordnern und fragen immer dasselbe.",
      build: "Eine geführte Einarbeitung mit Checkliste und einem Assistenten, der Fragen aus eurem Wissen beantwortet. Zugriff nur auf das, was die Rolle sehen darf.",
    },
    {
      id: "wissensdatenbank-aufbauen",
      name: "Wissensdatenbank",
      benefit: "Euer Wissen aus Ordnern und Mails, per Frage durchsuchbar.",
      pain: "Das Wissen liegt in Ordnern, Mails und Köpfen.",
      build: "Dein Wissen wird durchsuchbar, Fragen werden mit Quellenangabe beantwortet. Wer was lesen darf, legst du über Rechte fest.",
    },
    {
      id: "lead-qualifizierung-automatisieren",
      name: "Lead-Qualifizierung",
      benefit: "Neue Kontakte vorsortiert, die passenden zuerst.",
      pain: "Neue Kontakte kommen von überall, und keiner weiß, wen man zuerst anruft.",
      build: "Kontakte werden vorsortiert, die passenden zuerst, mit kurzer Zusammenfassung. Die Kriterien bestimmst du.",
    },
  ] as ToolCopyItem[],
};

type ToolsCopy = typeof TOOLS_DE;

const TOOLS_EN: ToolsCopy = {
  card: {
    open: "See an example",
    label: "Example",
    before: "Today",
    after: "With Venture Labs",
    cta: "Talk through your process",
    article: "Read more in the blog article",
    close: "Close",
  },
  items: [
    {
      id: "belege-scannen-digitalisieren",
      name: "Scan & file receipts",
      benefit: "Snap a photo, the receipt is filed in the right place in your books.",
      pain: "You spend a lot of time scanning and filing receipts.",
      build: "We build you a fully automated system: the receipt arrives by photo or email, is recognised, checked and filed. With approvals and permissions for who may see and confirm what.",
    },
    {
      id: "eingangsrechnungen-pruefen-bestellung-abgleich",
      name: "Check incoming invoices",
      benefit: "Matched against the order, deviations flagged.",
      pain: "Every invoice is compared with the order by hand, and deviations show up late.",
      build: "The system matches invoice and order, flags deviations and puts them in front of your team for approval. Nothing is waved through silently.",
    },
    {
      id: "zeiterfassung-handwerk-per-chat",
      name: "Time tracking",
      benefit: "Hours by chat or voice message, assigned straight to the project.",
      pain: "Hours are filled in from memory on Friday.",
      build: "Your team reports time by chat or voice message, the system assigns it to the right project and asks when something is unclear. Reports follow your rules.",
    },
    {
      id: "urlaubsantrag-digitalisieren",
      name: "Leave requests",
      benefit: "Requested, checked, in the calendar. No form ping-pong.",
      pain: "Leave requests arrive by email, note or chat and have to be entered into the calendar by hand.",
      build: "Submit the request, check cover and deadlines, approval by the right person, entry in the calendar. Permissions and rules as they apply at your company.",
    },
    {
      id: "ki-im-kundenservice-mittelstand",
      name: "Customer communication",
      benefit: "Requests sorted, reply drafted, your team approves.",
      pain: "Requests pile up in the inbox, and the same answers are written again and again.",
      build: "The system sorts requests and drafts a reply in your tone. Nothing is sent until a person agrees.",
    },
    {
      id: "angebotserstellung-automatisieren",
      name: "Quotes",
      benefit: "A customer request turns into a finished quote draft.",
      pain: "Turning every request into a quote costs time, every time.",
      build: "Product and quantity are read from the request, the draft is created in your CRM or template. You review and approve.",
    },
    {
      id: "mahnwesen-automatisieren",
      name: "Payment reminders",
      benefit: "Overdue invoices spotted, reminder prepared.",
      pain: "Overdue invoices are only noticed long after the due date.",
      build: "The system spots overdue invoices and prepares the reminder, your team only confirms. You set the stages and the tone.",
    },
    {
      id: "gemeinsames-postfach-sortieren",
      name: "Inbox triage",
      benefit: "Every email lands with the right team.",
      pain: "In the shared inbox nobody knows who is looking after which email.",
      build: "Every email is recognised and assigned to the right team or person, with a note on urgency. We set up responsibilities to match your process.",
    },
    {
      id: "terminvereinbarung-per-mail-automatisieren",
      name: "Appointments",
      benefit: "Meeting requests from emails go straight into the calendar.",
      pain: "Meeting requests sit in emails, and someone types them into the calendar by hand.",
      build: "The system reads the request, suggests free slots and enters the appointment once it is confirmed.",
    },
    {
      id: "digitales-onboarding-neue-mitarbeitende",
      name: "Onboarding",
      benefit: "New colleagues find answers without a long search.",
      pain: "New colleagues search through folders and keep asking the same questions.",
      build: "Guided onboarding with a checklist and an assistant that answers questions from your own knowledge. Access only to what the role may see.",
    },
    {
      id: "wissensdatenbank-aufbauen",
      name: "Knowledge base",
      benefit: "Your knowledge from folders and emails, searchable by question.",
      pain: "Knowledge lives in folders, emails and people's heads.",
      build: "Your knowledge becomes searchable, answers come with their source. Who may read what is set through permissions.",
    },
    {
      id: "lead-qualifizierung-automatisieren",
      name: "Lead qualification",
      benefit: "New contacts pre-sorted, the best fits first.",
      pain: "New contacts arrive from everywhere, and nobody knows who to call first.",
      build: "Contacts are pre-sorted, the best fits first, with a short summary. You decide the criteria.",
    },
  ],
};

/** Icon per card, by id. */
const TOOL_ICONS: Record<string, LucideIcon> = {
  "belege-scannen-digitalisieren": ScanLine,
  "eingangsrechnungen-pruefen-bestellung-abgleich": FileCheck,
  "zeiterfassung-handwerk-per-chat": Clock,
  "urlaubsantrag-digitalisieren": CalendarCheck,
  "ki-im-kundenservice-mittelstand": MessagesSquare,
  "angebotserstellung-automatisieren": FileText,
  "mahnwesen-automatisieren": BellRing,
  "gemeinsames-postfach-sortieren": Inbox,
  "terminvereinbarung-per-mail-automatisieren": CalendarClock,
  "digitales-onboarding-neue-mitarbeitende": UserPlus,
  "wissensdatenbank-aufbauen": BookOpen,
  "lead-qualifizierung-automatisieren": Target,
};

export function useToolCopy(): ToolsCopy {
  return useLocale().lang === "en" ? TOOLS_EN : TOOLS_DE;
}

/* ------------------------------------------------------------------ */
/* Tile and flipped card                                               */
/* ------------------------------------------------------------------ */

type ToolItem = ToolCopyItem & { Icon: LucideIcon; accent: string };

/** Where a card flew from: the tile's box on screen, so the card can start exactly there. */
type OpenCard = { index: number; rect: { left: number; top: number; width: number; height: number } };

function ToolTile({
  item,
  index,
  hidden,
  onOpen,
}: {
  item: ToolItem;
  index: number;
  hidden: boolean;
  onOpen: (rect: DOMRect, trigger: HTMLElement) => void;
}) {
  const COPY = useToolCopy();
  const { Icon, accent } = item;
  return (
    <Reveal delay={(index % 4) * 0.05} className="h-full">
      <div
        className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[color:var(--accent)] hover:shadow-[0_24px_60px_-24px_var(--accent)]"
        style={{ "--accent": accent, opacity: hidden ? 0 : 1, transitionProperty: hidden ? "none" : undefined } as CSSProperties}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `radial-gradient(circle at 0% 0%, ${accent}33 0%, transparent 65%)` }}
        />
        <span
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110"
          style={{ backgroundColor: `${accent}26`, color: accent }}
        >
          <Icon size={24} strokeWidth={2.25} />
        </span>
        <h3
          className="relative font-bold leading-tight tracking-[-0.02em] text-white [hyphens:auto] [overflow-wrap:anywhere]"
          style={{ fontSize: "clamp(1.25rem, 1.5vw, 1.5rem)" }}
        >
          {item.name}
        </h3>
        <p
          className="relative font-light leading-relaxed text-white/60 transition-colors duration-300 group-hover:text-white/85"
          style={{ fontSize: "var(--text-small)" }}
        >
          {item.benefit}
        </p>
        <span
          aria-hidden
          className="relative mt-auto inline-flex items-center gap-1.5 pt-1 font-semibold opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          style={{ color: accent, fontSize: "var(--text-small)" }}
        >
          <RotateCw size={14} strokeWidth={2.5} className="transition-transform duration-500 group-hover:rotate-180" />
          {COPY.card.open}
        </span>
        {/* The whole tile is the button; the heading above stays a real heading. */}
        <button
          type="button"
          aria-haspopup="dialog"
          aria-label={`${item.name}: ${COPY.card.open}`}
          onClick={(e) => onOpen((e.currentTarget.parentElement as HTMLElement).getBoundingClientRect(), e.currentTarget)}
          className="absolute inset-0 z-10 cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        />
      </div>
    </Reveal>
  );
}

/**
 * The flipped tool card: it starts exactly on the clicked tile, turns around and flies to the middle of the
 * screen, where its back shows a small example (the situation today, what we would build, always built around
 * the customer's own way of working). Escape, the backdrop and the close button bring it back. Under
 * reduced motion it just fades in, already showing the back.
 */
function ToolCardOverlay({
  open,
  item,
  reduced,
  placement,
  onClose,
}: {
  open: OpenCard | null;
  item: ToolItem | null;
  reduced: boolean;
  placement: string;
  onClose: () => void;
}) {
  const COPY = useToolCopy();
  const { localizedPath } = useLocale();
  // Link the article only once it exists: drafts are absent from the published list, so no dead link on live.
  const posts = useBlogData();
  const previewPosts = useBlogPreviewExtras();
  const articleExists = !!item && [...posts, ...previewPosts].some((p) => p.slug === item.id);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      // Keep Tab inside the dialog: it holds only the article or booking link and the close button.
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  // The card's final width, and where it starts: the tile's centre, scaled to the tile's width.
  const vw = typeof window === "undefined" ? 1200 : window.innerWidth;
  const vh = typeof window === "undefined" ? 800 : window.innerHeight;
  const finalWidth = Math.min(vw * 0.92, 520);
  const from = open
    ? {
        x: open.rect.left + open.rect.width / 2 - vw / 2,
        y: open.rect.top + open.rect.height / 2 - vh / 2,
        scale: open.rect.width / finalWidth,
      }
    : { x: 0, y: 0, scale: 1 };
  const face = "[backface-visibility:hidden] [-webkit-backface-visibility:hidden] rounded-3xl";
  const accent = item?.accent ?? PURPLE;
  const Icon = item?.Icon;
  const buttonClass = "inline-flex items-center justify-center gap-2 self-start rounded-lg px-6 py-3 font-bold transition-all hover:scale-[1.02]";
  const buttonStyle = { backgroundColor: accent, color: onAccent(accent), fontSize: "var(--text-body)" };

  return (
    <AnimatePresence>
      {open && item && Icon && (
        <motion.div
          key="tool-card-backdrop"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <div style={{ perspective: 1600 }} onClick={(e) => e.stopPropagation()}>
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="tool-card-title"
              className="grid"
              style={{ width: finalWidth, transformStyle: "preserve-3d" }}
              initial={reduced ? { opacity: 0, rotateY: 180 } : { ...from, rotateY: 0 }}
              animate={reduced ? { opacity: 1, rotateY: 180 } : { x: 0, y: 0, scale: 1, rotateY: 180 }}
              exit={reduced ? { opacity: 0, rotateY: 180 } : { ...from, rotateY: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }}
              transition={reduced ? { duration: 0.2 } : { type: "spring", stiffness: 200, damping: 24, mass: 0.8 }}
            >
              {/* Front: looks like the tile it came from, so the flip reads as the tile turning around. */}
              <div
                aria-hidden
                className={`${face} flex flex-col gap-4 p-7`}
                style={{ gridArea: "1 / 1", backgroundColor: "#14131c", boxShadow: `inset 0 0 0 1px ${accent}66` }}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${accent}26`, color: accent }}>
                  <Icon size={24} strokeWidth={2.25} />
                </span>
                <span className="font-bold leading-tight tracking-[-0.02em] text-white" style={{ fontSize: "1.5rem" }}>
                  {item.name}
                </span>
                <span className="font-light leading-relaxed text-white/60" style={{ fontSize: "var(--text-small)" }}>
                  {item.benefit}
                </span>
              </div>

              {/* Back: the example. */}
              <div
                className={`${face} relative flex max-h-[88vh] flex-col gap-5 overflow-y-auto p-7 sm:p-8`}
                style={{
                  gridArea: "1 / 1",
                  transform: "rotateY(180deg)",
                  background: `radial-gradient(circle at 0% 0%, ${accent}2e 0%, transparent 60%), #14131c`,
                  boxShadow: `inset 0 0 0 1.5px ${accent}, 0 30px 90px -30px ${accent}`,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl" style={{ backgroundColor: `${accent}26`, color: accent }}>
                      <Icon size={22} strokeWidth={2.25} />
                    </span>
                    <span
                      className="rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.18em]"
                      style={{ backgroundColor: `${accent}26`, color: accent }}
                    >
                      {COPY.card.label}
                    </span>
                  </div>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={onClose}
                    aria-label={COPY.card.close}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <X size={18} />
                  </button>
                </div>

                <h3 id="tool-card-title" className="font-bold leading-tight tracking-[-0.025em] text-white" style={{ fontSize: "clamp(1.5rem, 2vw, 1.9rem)" }}>
                  {item.name}
                </h3>

                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-white/45">{COPY.card.before}</span>
                    <p className="font-light leading-relaxed text-white/75" style={{ fontSize: "var(--text-body)" }}>
                      {item.pain}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.18em]" style={{ color: accent }}>
                      {COPY.card.after}
                    </span>
                    <p className="font-medium leading-relaxed text-white" style={{ fontSize: "var(--text-body)" }}>
                      {item.build}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  {articleExists ? (
                    <Link to={localizedPath(`/blog/${item.id}`)} className={buttonClass} style={buttonStyle}>
                      {COPY.card.article}
                      <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent(EVENTS.callLinkClicked, placement, CTAS.bookCall)}
                      className={buttonClass}
                      style={buttonStyle}
                    >
                      {COPY.card.cta}
                      <ArrowRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Grid                                                                */
/* ------------------------------------------------------------------ */

/**
 * The tool tiles with their flip-out example. `ids` picks and orders the cards (all twelve when left out);
 * `accent` gives every tile one colour, otherwise they cycle through the homepage accents.
 */
export function ToolCardGrid({
  reduced,
  placement,
  ids,
  accent,
}: {
  reduced: boolean;
  placement: string;
  ids?: string[];
  accent?: string;
}) {
  const COPY = useToolCopy();
  const [open, setOpen] = useState<OpenCard | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const chosen = ids ? ids.map((id) => COPY.items.find((t) => t.id === id)).filter((t): t is ToolCopyItem => Boolean(t)) : COPY.items;
  const items: ToolItem[] = chosen.map((t, i) => ({ ...t, Icon: TOOL_ICONS[t.id] ?? ScanLine, accent: accent ?? ACCENTS[i % ACCENTS.length] }));

  const openCard = useCallback((index: number, rect: DOMRect, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setOpen({ index, rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height } });
  }, []);
  const closeCard = useCallback(() => {
    setOpen(null);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((t, i) => (
          <ToolTile key={t.id} item={t} index={i} hidden={open?.index === i} onOpen={(rect, trigger) => openCard(i, rect, trigger)} />
        ))}
      </div>
      <ToolCardOverlay open={open} item={open ? items[open.index] : null} reduced={reduced} placement={placement} onClose={closeCard} />
    </>
  );
}
