# SEO-Strategie: Venture Labs für den Mittelstand

Festgehalten im Claude-Doc „Venture Labs – SEO für den Mittelstand“ (Stand 19.11.2026):
https://claude.ai/artifact/BdzAmwodXthhUo6dZXjKbZ

Das Doc ist die ausführliche Fassung. Diese Datei ist die Kurzform fürs Repo.

## Leitlinie
Nicht auf „KI-Agentur“ optimieren, sondern auf die Abläufe, nach denen ein Mittelständler sucht
(„Eingangsrechnungen automatisieren“, „Urlaubsanträge digitalisieren“, „KI im Kundenservice“).
Suchphasen: Problem → Möglichkeit → Einordnung/Risiko → Anbieter.

## Keyword-Cluster
A = jetzt, B = nächstes Quartal, C = läuft mit. Suchvolumen sind nicht geprüft.

| Prio | Cluster | Beispiel-Suchanfragen | Zielseite (Stand Doc) |
| --- | --- | --- | --- |
| A | Belege & Eingangsrechnungen | Eingangsrechnungen automatisieren, Belege scannen KI, Belegerfassung KI KMU | neue Use-Case-Seite |
| A | KI-Agenten für Unternehmen | KI-Agenten Unternehmen, KI-Agent entwickeln lassen, KI-Agent Kosten | /leistungen/ki-agenten-unternehmen |
| A | KI-Potenzialanalyse | KI Potenzialanalyse, KI Readiness Check, KI Beratung Mittelstand | /leistungen/ki-potenzialanalyse |
| A | Kundenkommunikation | KI Kundenservice KMU, E-Mails automatisch beantworten KI, Anfragen sortieren KI | neue Use-Case-Seite |
| B | HR-Routinen | Urlaubsanträge digitalisieren, Zeiterfassung per App/Chat, Onboarding automatisieren | neue Use-Case-Seite |
| B | Kosten & Förderung | was kostet ein KI-Agent, KI Förderung KMU, KI Kosten Mittelstand | Artikel (Entwurf) |
| B | Risiko & Recht | KI DSGVO Unternehmen, EU AI Act KMU, KI-Agent Freigabe | Artikel (teils Entwurf) |
| C | Begriffe | Was ist ein KI-Agent, Agentic AI, RAG, MCP, Human in the Loop | /wissen |
| C | Instandhaltung & Maschinen | digitale Maschinenakte, QR-Code Maschine Dokumentation, Wartungswissen sichern | /leistungen/digitale-maschinenakte |

## Content-Plan (Reihenfolge)
1. Entwürfe freigeben (Kosten, Förderung, Anwendungsfälle, Readiness-Check, Belege und Mails zuerst, dann Glossar) und auf Landingpages verlinken
2. Use-Case-Seite „Belege & Eingangsrechnungen mit KI“
3. Use-Case-Seite „Kundenanfragen mit KI beantworten“
4. Use-Case-Seite „HR-Routinen mit KI“
5. Startseite live schalten, Tool-Kacheln auf die Use-Case-Seiten verlinken
6. Artikel zu DSGVO und EU AI Act (nur mit geprüften Rechtsquellen)
7. Je ein Case pro Use-Case-Seite
8. Branchen- oder Regionsseiten, erst wenn die Use-Case-Seiten ranken

## Abweichung seit dem Doc
Die Leistungsseite wurde danach auf „KI-Agentur Düsseldorf“, „KI-Beratung“, „KI-Automatisierung“
und „KI-Potenzialanalyse“ ausgerichtet. Das widerspricht bei „KI-Agentur“ der Leitlinie oben und ist
noch nicht entschieden.

## Offen
- Suchvolumen je Cluster prüfen, Search-Console-Daten ansehen
- Wer gibt die Entwürfe frei?
- Welche Branchen fragen an?
- Dürfen Zahlen aus der eigenen Beleg-Inbox veröffentlicht werden?

## Gegenprüfung vom 05.12.2026
Suchvolumen: Deutschland, Suchen pro Monat, Schätzwerte eines Drittanbieters (AnyAPI).
Search Console: Property venturelabs.team.

### Empfehlung (noch nicht in der Cluster-Tabelle oben eingearbeitet)
- Auf A setzen: „KI Beratung“ (1.900), „KI Agentur“ (1.000), „KI Automatisierung“ (880), „KI für Unternehmen“ (390).
- Ablaufseiten als Vertriebsseiten sehen, Traffic ist klein: „Eingangsrechnungen automatisieren“ 10, „KI im Kundenservice“ 110.
- Förderung und DSGVO nicht überschätzen: „KI Förderung“ 210, „KI DSGVO“ 90.

### Search Console (09/2025 bis 12/2026)
- Von 1.952 Klicks in den abgerufenen Suchanfragen waren nur 47 ohne Markenbezug (Trennung automatisch, ungefähr).
- Impressionen ohne Marke hängen an alten Themen (Nearshoring, Team as a Service). Zu KI praktisch keine Rankings.
- Alte Adressen lieferten 404: Weiterleitungen in PR venture-labs/landing-page#74.
- `sitemap.xml` ist noch nicht eingereicht.

Nicht geprüft: Backlinks, deutsche Google-Ergebnisseiten, Indexierungsbericht.

## Artikelplan: je ein Artikel pro Startseiten-Karte
Entscheidung vom 05.12.2026. Karten aus `src/app/pages/StartNeu.tsx` (ToolWall).
Das Keyword ist ein Vorschlag. „–“ heißt: keine Zahl abgefragt oder geliefert.

| Karte | Keyword-Vorschlag (Suchen/Monat) | Vorhandener Entwurf als Basis |
| --- | --- | --- |
| Belege scannen & ablegen | belege scannen (210), belege digitalisieren (90) | ki-automatisierung-belege-mails (teilweise) |
| Eingangsrechnungen prüfen | rechnungsverarbeitung (70), digitale rechnungsverarbeitung (90) | ki-automatisierung-belege-mails (teilweise) |
| Zeiterfassung | zeiterfassung handwerk (260); „zeiterfassung“ (8.100) sucht eher Software | – |
| Urlaubsanträge | urlaubsantrag (2.900), Suchabsicht vermutlich Vorlage | – |
| Kundenkommunikation | ki im kundenservice (110) | ki-agenten-freigabe-regeln (teilweise) |
| Angebote | angebotserstellung (590) | – |
| Mahnwesen | mahnwesen (590), zahlungserinnerung (2.900, vermutlich Vorlage) | – |
| Postfach sortieren | e-mail management (140) | ki-agenten-freigabe-regeln (teilweise) |
| Termine | – | – |
| Onboarding | onboarding checkliste (260), digitales onboarding (140) | – |
| Wissensdatenbank | wissensdatenbank (720) | ki-quellen-rag (teilweise) |
| Lead-Qualifizierung | lead qualifizierung (110) | – |

## Weitere Artikel passend zu dieser Strategie
Zusätzlich zu den Karten-Artikeln. „Positionspapier“ meint dieses Dokument. Vorschlag, Reihenfolge noch offen.

| Thema | Cluster | Stand |
| --- | --- | --- |
| KI-Beratung für den Mittelstand: wann sie sich lohnt | KI Beratung (1.900) | neu |
| KI-Automatisierung: welche Abläufe sich zuerst eignen | KI Automatisierung (880), ki anwendungsfälle finden | Entwurf `ki-anwendungsfaelle-finden` |
| KI für Unternehmen: wie man klein anfängt | KI für Unternehmen (390) | neu |
| KI-Readiness-Check: zwölf Fragen | KI-Potenzialanalyse | Entwurf `ki-readiness-check-fragen-fuer-geschaeftsfuehrer` |
| Was kostet ein KI-Agent? | Kosten & Förderung | Entwurf `was-kostet-ein-ki-agent` |
| KI-Förderung für KMU | Kosten & Förderung | Entwurf `ki-foerderung-fuer-kmu` |
| Dürfen KI-Agenten selbst Mails senden? | Risiko & Recht | Entwurf `ki-agenten-freigabe-regeln` |
| KI und DSGVO im Mittelstand | Risiko & Recht | neu, nur mit geprüften Rechtsquellen |
| EU AI Act: was KMU tun müssen | Risiko & Recht | neu, nur mit geprüften Rechtsquellen |
