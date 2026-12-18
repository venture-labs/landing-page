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
  Activity,
  BarChart3,
  Calculator,
  CheckCheck,
  FileSearch,
  FlaskConical,
  GitBranch,
  Layers,
  LayoutDashboard,
  Lightbulb,
  ListChecks,
  MessageCircle,
  MousePointerClick,
  Presentation,
  QrCode,
  Quote,
  RefreshCcw,
  Repeat,
  Rocket,
  Sheet,
  SlidersHorizontal,
  Users,
  Wrench,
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
 * Each card is identified by an id, the slug of its blog article where there is one; a card without an article
 * offers a call instead. The homepage shows `items`; service pages pick from `items` and `more` through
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
  /** Further cards, only on the service pages (picked through `toolCards`); the homepage shows `items`. */
  more: [
    {
      id: "kundenportal",
      name: "Kundenportal",
      benefit: "Kunden sehen Status, Dokumente und Rechnungen selbst.",
      pain: "Kunden rufen an oder schreiben, um zu fragen, wo ihr Auftrag steht.",
      build: "Ein Portal, in dem deine Kunden Aufträge, Dokumente und Rechnungen selbst einsehen. Ein Assistent beantwortet Fragen zum eigenen Auftrag, mit Zugriff nur auf die eigenen Daten.",
    },
    {
      id: "excel-zur-web-app",
      name: "Aus Excel wird ein Produkt",
      benefit: "Die gewachsene Liste wird zur Web-App, die alle gleichzeitig nutzen.",
      pain: "Ein zentrales Excel hält den Betrieb zusammen, aber nur eine Person versteht es wirklich.",
      build: "Wir bauen daraus eine Web-App mit klaren Masken, Rechten und Verlauf. Die KI prüft Eingaben auf Plausibilität und füllt aus, was sich aus vorhandenen Daten ergibt.",
    },
    {
      id: "digitale-maschinenakte-qr-code",
      name: "Digitale Maschinenakte",
      benefit: "QR-Code scannen, Handbuch und Wartungshistorie öffnen sich.",
      pain: "Anleitungen und Wartungsprotokolle liegen im Ordner im Büro, nicht an der Maschine.",
      build: "Ein QR-Code an jeder Maschine öffnet ihre Akte: Dokumente, Historie, offene Punkte. Einträge macht dein Team direkt vor Ort, per Handy.",
    },
    {
      id: "ki-assistent-betriebsanleitung-quellenangabe",
      name: "Assistent für Anleitungen",
      benefit: "Fragen zur Maschine, Antwort mit Fundstelle im Handbuch.",
      pain: "Wer eine Antwort sucht, blättert sich durch Hunderte Seiten Betriebsanleitung.",
      build: "Ein Assistent, der in euren Anleitungen nachschlägt, die Fundstelle nennt und „nicht gefunden“ sagt, wenn etwas fehlt. Für dein Team oder als Service für deine Kunden.",
    },
    {
      id: "ki-konfigurator",
      name: "Konfigurator mit Beratung",
      benefit: "Kunden stellen ihr Produkt zusammen, die KI berät dabei.",
      pain: "Jede Variante muss im Vertrieb erklärt und von Hand durchgerechnet werden.",
      build: "Ein Konfigurator, der aus euren Regeln weiß, was zusammenpasst, Fragen der Kunden beantwortet und am Ende eine saubere Anfrage an deinen Vertrieb übergibt.",
    },
    {
      id: "auswertungen-per-frage",
      name: "Auswertungen per Frage",
      benefit: "Zahlen aus deinen Systemen, abgefragt in ganzen Sätzen.",
      pain: "Für jede Auswertung muss jemand Daten exportieren und eine Tabelle bauen.",
      build: "Ein Dashboard mit den Kennzahlen, die du brauchst, plus eine Suche in normaler Sprache. Jede Antwort zeigt, aus welchen Daten sie stammt.",
    },
    {
      id: "wartungswissen-sichern",
      name: "Wartungswissen sichern",
      benefit: "Das Wissen erfahrener Leute bleibt im Betrieb.",
      pain: "Wenn der erfahrene Kollege geht, geht sein Wissen mit.",
      build: "Eine App, in der dein Team Kniffe und Lösungen per Sprachnachricht oder Foto festhält. Die KI ordnet sie der richtigen Maschine zu und macht sie auffindbar.",
    },
    {
      id: "altsystem-abloesen",
      name: "Altsystem ablösen",
      benefit: "Die alte Branchensoftware wird Schritt für Schritt ersetzt.",
      pain: "Eine alte Software bremst alle, aber ein Wechsel scheint zu riskant.",
      build: "Wir ersetzen sie Stück für Stück: erst ein Modul, dann das nächste, die Daten ziehen mit. Kein großer Stichtag, an dem alles gleichzeitig umgestellt wird.",
    },
    {
      id: "agent-interface",
      name: "Interface für KI-Agenten",
      benefit: "Zeigt, was die KI gerade tut, und warum.",
      pain: "Die KI arbeitet im Hintergrund, und niemand sieht, was sie entschieden hat.",
      build: "Eine Oberfläche, die jeden Schritt des Agenten sichtbar macht: was er gelesen hat, was er vorschlägt, worauf er sich stützt. So kann dein Team eingreifen, bevor etwas passiert.",
    },
    {
      id: "human-in-the-loop",
      name: "Freigabe in einem Klick",
      benefit: "Entwürfe prüfen, ändern, freigeben, ohne Umweg.",
      pain: "Die KI liefert Entwürfe, aber das Prüfen kostet fast so viel Zeit wie das Selbermachen.",
      build: "Eine Freigabe-Ansicht, in der Vorschlag, Quelle und Änderung nebeneinanderstehen. Freigeben, anpassen oder zurückweisen geht mit einem Klick.",
    },
    {
      id: "assistent-im-produkt",
      name: "Assistent im Produkt",
      benefit: "Nutzer fragen in normaler Sprache, der Assistent erledigt es.",
      pain: "Nutzer finden Funktionen nicht und schreiben stattdessen an den Support.",
      build: "Ein Assistent direkt in deiner Software, der Fragen beantwortet und einfache Aktionen ausführt. Was er darf, regeln Rechte, nicht der Text im Prompt.",
    },
    {
      id: "ki-quellen-rag",
      name: "Antworten mit Quelle",
      benefit: "Jede Antwort zeigt, woher sie stammt.",
      pain: "Niemand traut den Antworten der KI, weil nicht klar ist, woher sie kommen.",
      build: "Wir gestalten Antworten so, dass die Quelle direkt dabeisteht und sich mit einem Klick öffnen lässt. Lücken werden offen gezeigt statt überspielt.",
    },
    {
      id: "gefuehrter-ablauf",
      name: "Geführt statt Formular",
      benefit: "Aus vierzig Feldern werden ein paar klare Schritte.",
      pain: "Lange Formulare schrecken ab, und die Hälfte der Angaben ist unvollständig.",
      build: "Ein geführter Ablauf, der nur fragt, was gerade nötig ist, und den Rest aus vorhandenen Daten ergänzt. Fehler fallen auf, bevor jemand auf Absenden klickt.",
    },
    {
      id: "design-systems-hebel",
      name: "Design-System",
      benefit: "Einmal gestaltet, in jedem Feature wiederverwendet.",
      pain: "Jedes neue Feature sieht ein bisschen anders aus und wird von Grund auf neu gebaut.",
      build: "Ein Design-System mit Komponenten, Regeln und Code, das Design und Entwicklung teilen. Neue Screens entstehen aus Bausteinen statt aus leeren Seiten.",
    },
    {
      id: "user-research-schnell",
      name: "Nutzer verstehen",
      benefit: "Gespräche mit echten Nutzern, bevor gebaut wird.",
      pain: "Entscheidungen fallen nach Bauchgefühl, und am Ende nutzt keiner die neue Funktion.",
      build: "Wir sprechen mit deinen Nutzern, schauen zu, wie sie arbeiten, und übersetzen das in klare Anforderungen. Schnell genug, dass es in den laufenden Sprint passt.",
    },
    {
      id: "klickbarer-prototyp",
      name: "Klickbarer Prototyp",
      benefit: "Ausprobieren, bevor eine Zeile Code entsteht.",
      pain: "Über ein neues Tool wird wochenlang diskutiert, ohne dass jemand es gesehen hat.",
      build: "Ein klickbarer Prototyp in wenigen Tagen, den dein Team und deine Kunden ausprobieren. Was nicht funktioniert, fliegt raus, bevor es teuer wird.",
    },
    {
      id: "chancen-finden",
      name: "Chancen finden",
      benefit: "Aus Kundenfragen und Daten wird eine Geschäftsidee.",
      pain: "Ideen für neues Geschäft gibt es viele, aber keine wird je ernsthaft geprüft.",
      build: "Wir sammeln mit dir, was Kunden immer wieder fragen und welche Daten oder Fähigkeiten im Betrieb ungenutzt liegen. Die Ideen bewerten wir nach Markt, Aufwand und Passung.",
    },
    {
      id: "geschaeftsmodell-rechnen",
      name: "Geschäftsmodell rechnen",
      benefit: "Wer zahlt wofür, und ab wann trägt es sich?",
      pain: "Die Idee klingt gut, aber niemand hat durchgerechnet, ob sie sich trägt.",
      build: "Gemeinsam bauen wir Lean Canvas und Umsatzmodell: Zielgruppe, Preis, Kosten, Kanäle. Die Annahmen stehen offen da, damit sie sich testen lassen.",
    },
    {
      id: "nachfrage-testen",
      name: "Nachfrage testen",
      benefit: "Erst prüfen, ob jemand es will, dann bauen.",
      pain: "Monate fließen in ein Produkt, bevor ein einziger Kunde gefragt wurde.",
      build: "Eine Landingpage, ein paar Gespräche, eine Warteliste oder ein Vorverkauf. In wenigen Wochen zeigt sich, ob die Nachfrage echt ist.",
    },
    {
      id: "warum-mvps-floppen",
      name: "MVP mit klarem Fokus",
      benefit: "Nur bauen, was die wichtigste Frage beantwortet.",
      pain: "Das MVP wächst und wächst, und der Launch rückt immer weiter weg.",
      build: "Wir schneiden das MVP auf den Kern zu, der die riskanteste Annahme testet. Was sich wiederholt, übernimmt von Anfang an die KI.",
    },
    {
      id: "pitch-zu-produkt",
      name: "Vom Pitch zum Produkt",
      benefit: "Von der Idee zum ersten zahlenden Kunden.",
      pain: "Zwischen Pitch-Deck und laufendem Produkt liegt eine Lücke, die kaum ein Team allein schließt.",
      build: "Strategie, Design und Entwicklung aus einem Team, in kurzen Zyklen. Du siehst jede Woche, was entstanden ist, und entscheidest mit.",
    },
    {
      id: "neues-geschaeft-aus-dem-bestand",
      name: "Neues Geschäft aus dem Bestand",
      benefit: "Aus vorhandenem Know-how wird ein eigenes Angebot.",
      pain: "Im Betrieb steckt Wissen, das andere auch brauchen, aber niemand macht ein Angebot daraus.",
      build: "Wir prüfen, was sich daraus verkaufen lässt, als Service, Software oder eigene Marke, und bauen es als eigenständiges Venture neben dem Kerngeschäft auf.",
    },
    {
      id: "digitaler-service",
      name: "Digitaler Service zum Produkt",
      benefit: "Zur Maschine oder Leistung kommt ein laufendes Angebot.",
      pain: "Umsatz entsteht nur beim Verkauf, danach bricht der Kontakt zum Kunden ab.",
      build: "Ein digitales Angebot, das an dein Produkt anschließt: Wartungsabo, Portal, Auswertungen. Das bringt wiederkehrenden Umsatz und einen Grund, im Gespräch zu bleiben.",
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
  /** Further cards, only on the service pages (picked through `toolCards`); the homepage shows `items`. */
  more: [
    {
      id: "kundenportal",
      name: "Customer portal",
      benefit: "Customers check status, documents and invoices themselves.",
      pain: "Customers call or write to ask where their order stands.",
      build: "A portal where your customers see their orders, documents and invoices themselves. An assistant answers questions about their own order, with access to their own data only.",
    },
    {
      id: "excel-zur-web-app",
      name: "From spreadsheet to product",
      benefit: "The spreadsheet that grew over years becomes a web app everyone can use at once.",
      pain: "One central spreadsheet holds the business together, but only one person really understands it.",
      build: "We turn it into a web app with clear screens, permissions and history. The AI checks entries for plausibility and fills in what follows from existing data.",
    },
    {
      id: "digitale-maschinenakte-qr-code",
      name: "Digital machine record",
      benefit: "Scan a QR code, the manual and maintenance history open.",
      pain: "Manuals and maintenance logs sit in a folder in the office, not at the machine.",
      build: "A QR code on every machine opens its record: documents, history, open items. Your team adds entries on the spot, by phone.",
    },
    {
      id: "ki-assistent-betriebsanleitung-quellenangabe",
      name: "Assistant for manuals",
      benefit: "Ask about the machine, get an answer with the page in the manual.",
      pain: "Anyone looking for an answer leafs through hundreds of pages of manual.",
      build: "An assistant that looks things up in your manuals, names the passage and says “not found” when something is missing. For your team, or as a service for your customers.",
    },
    {
      id: "ki-konfigurator",
      name: "Configurator with advice",
      benefit: "Customers put their product together, the AI advises along the way.",
      pain: "Every variant has to be explained by sales and calculated by hand.",
      build: "A configurator that knows from your rules what fits together, answers customers’ questions and hands a clean request to your sales team at the end.",
    },
    {
      id: "auswertungen-per-frage",
      name: "Reports on request",
      benefit: "Figures from your systems, asked for in plain sentences.",
      pain: "For every report someone has to export data and build a spreadsheet.",
      build: "A dashboard with the figures you need, plus a search in plain language. Every answer shows which data it comes from.",
    },
    {
      id: "wartungswissen-sichern",
      name: "Keep maintenance know-how",
      benefit: "What experienced people know stays in the company.",
      pain: "When the experienced colleague leaves, their knowledge leaves too.",
      build: "An app where your team records tricks and fixes by voice message or photo. The AI assigns them to the right machine and makes them easy to find.",
    },
    {
      id: "altsystem-abloesen",
      name: "Replace legacy software",
      benefit: "The old industry software is replaced step by step.",
      pain: "Old software slows everyone down, but switching seems too risky.",
      build: "We replace it piece by piece: one module, then the next, with the data moving along. No big cut-over day where everything changes at once.",
    },
    {
      id: "agent-interface",
      name: "Interface for AI agents",
      benefit: "Shows what the AI is doing right now, and why.",
      pain: "The AI works in the background, and nobody sees what it decided.",
      build: "An interface that makes every step of the agent visible: what it read, what it suggests, what it relies on. So your team can step in before anything happens.",
    },
    {
      id: "human-in-the-loop",
      name: "One-click approval",
      benefit: "Review, edit and approve drafts without detours.",
      pain: "The AI delivers drafts, but reviewing them takes almost as long as doing it yourself.",
      build: "An approval view where suggestion, source and change sit side by side. Approve, adjust or reject in one click.",
    },
    {
      id: "assistent-im-produkt",
      name: "In-product assistant",
      benefit: "Users ask in plain language, the assistant gets it done.",
      pain: "Users can’t find features and write to support instead.",
      build: "An assistant right inside your software that answers questions and carries out simple actions. What it may do is set by permissions, not by the text of a prompt.",
    },
    {
      id: "ki-quellen-rag",
      name: "Answers with sources",
      benefit: "Every answer shows where it comes from.",
      pain: "Nobody trusts the AI’s answers because it’s unclear where they come from.",
      build: "We design answers so the source sits right next to them and opens in one click. Gaps are shown openly instead of glossed over.",
    },
    {
      id: "gefuehrter-ablauf",
      name: "Guided, not a form",
      benefit: "Forty fields become a few clear steps.",
      pain: "Long forms put people off, and half the entries are incomplete.",
      build: "A guided flow that only asks what is needed right now and fills in the rest from existing data. Mistakes show up before anyone clicks submit.",
    },
    {
      id: "design-systems-hebel",
      name: "Design system",
      benefit: "Designed once, reused in every feature.",
      pain: "Every new feature looks a little different and is built from scratch.",
      build: "A design system of components, rules and code that design and development share. New screens are built from building blocks instead of blank pages.",
    },
    {
      id: "user-research-schnell",
      name: "Understand your users",
      benefit: "Conversations with real users before anything is built.",
      pain: "Decisions are made on gut feeling, and in the end nobody uses the new feature.",
      build: "We talk to your users, watch how they work and turn that into clear requirements. Fast enough to fit into the current sprint.",
    },
    {
      id: "klickbarer-prototyp",
      name: "Clickable prototype",
      benefit: "Try it out before a line of code is written.",
      pain: "A new tool is discussed for weeks without anyone having seen it.",
      build: "A clickable prototype in a few days that your team and your customers try out. What doesn’t work is dropped before it gets expensive.",
    },
    {
      id: "chancen-finden",
      name: "Find opportunities",
      benefit: "Customer questions and data turn into a business idea.",
      pain: "There are plenty of ideas for new business, but none is ever seriously tested.",
      build: "Together we collect what customers keep asking and which data or skills lie unused in the company. We rate the ideas by market, effort and fit.",
    },
    {
      id: "geschaeftsmodell-rechnen",
      name: "Run the numbers",
      benefit: "Who pays for what, and when does it pay off?",
      pain: "The idea sounds good, but nobody has worked out whether it pays off.",
      build: "Together we build the lean canvas and revenue model: audience, price, costs, channels. The assumptions are stated openly so they can be tested.",
    },
    {
      id: "nachfrage-testen",
      name: "Test demand",
      benefit: "First check whether anyone wants it, then build.",
      pain: "Months go into a product before a single customer has been asked.",
      build: "A landing page, a few conversations, a waiting list or a pre-sale. Within a few weeks it shows whether demand is real.",
    },
    {
      id: "warum-mvps-floppen",
      name: "A focused MVP",
      benefit: "Build only what answers the most important question.",
      pain: "The MVP keeps growing, and the launch keeps moving further away.",
      build: "We cut the MVP down to the core that tests the riskiest assumption. What repeats is handled by AI from day one.",
    },
    {
      id: "pitch-zu-produkt",
      name: "From pitch to product",
      benefit: "From the idea to the first paying customer.",
      pain: "Between pitch deck and running product there’s a gap few teams close on their own.",
      build: "Strategy, design and development from one team, in short cycles. You see what was built every week and decide along with us.",
    },
    {
      id: "neues-geschaeft-aus-dem-bestand",
      name: "New business from what you have",
      benefit: "Existing know-how becomes an offer of its own.",
      pain: "Your company holds knowledge others need too, but nobody turns it into an offer.",
      build: "We check what can be sold from it, as a service, software or a brand of its own, and build it as a separate venture next to the core business.",
    },
    {
      id: "digitaler-service",
      name: "Digital service for your product",
      benefit: "Your machine or service gets an ongoing offer.",
      pain: "Revenue only comes at the sale, after that contact with the customer breaks off.",
      build: "A digital offer that builds on your product: maintenance plan, portal, reports. It brings recurring revenue and a reason to stay in touch.",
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
  "kundenportal": LayoutDashboard,
  "excel-zur-web-app": Sheet,
  "digitale-maschinenakte-qr-code": QrCode,
  "ki-assistent-betriebsanleitung-quellenangabe": FileSearch,
  "ki-konfigurator": SlidersHorizontal,
  "auswertungen-per-frage": BarChart3,
  "wartungswissen-sichern": Wrench,
  "altsystem-abloesen": RefreshCcw,
  "agent-interface": Activity,
  "human-in-the-loop": CheckCheck,
  "assistent-im-produkt": MessageCircle,
  "ki-quellen-rag": Quote,
  "gefuehrter-ablauf": ListChecks,
  "design-systems-hebel": Layers,
  "user-research-schnell": Users,
  "klickbarer-prototyp": MousePointerClick,
  "chancen-finden": Lightbulb,
  "geschaeftsmodell-rechnen": Calculator,
  "nachfrage-testen": FlaskConical,
  "warum-mvps-floppen": Rocket,
  "pitch-zu-produkt": Presentation,
  "neues-geschaeft-aus-dem-bestand": GitBranch,
  "digitaler-service": Repeat,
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

  const pool = [...COPY.items, ...COPY.more];
  const chosen = ids ? ids.map((id) => pool.find((t) => t.id === id)).filter((t): t is ToolCopyItem => Boolean(t)) : COPY.items;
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
