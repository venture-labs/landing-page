/**
 * The machine-readable form (YYYY-MM-DD) of a post's display date, which the content files carry as text:
 * "14. Dezember 2026" (de) or "December 14, 2026" (en). Free of React and Node-only APIs so the prerender
 * script and the article page share it. Returns "" when the text is in neither form.
 */
const DE = ["januar", "februar", "märz", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "dezember"];
const EN = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];

export function postDateIso(text: string): string {
  const t = text.trim().toLowerCase();
  let day: number, month: number, year: number;
  let m = t.match(/^(\d{1,2})\.\s*([a-zä]+)\s+(\d{4})$/);
  if (m) {
    day = +m[1]; month = DE.indexOf(m[2]); year = +m[3];
  } else if ((m = t.match(/^([a-z]+)\s+(\d{1,2}),\s*(\d{4})$/))) {
    month = EN.indexOf(m[1]); day = +m[2]; year = +m[3];
  } else return "";
  if (month < 0) return "";
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
