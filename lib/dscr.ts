// Simplified DSCR estimate: monthly rent divided by monthly PITIA.
// Educational only. The qualifying convention must be approved before launch.

export function toNumber(text: string | null | undefined): number {
  const n = parseFloat(String(text ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export type DscrInputs = { rent: number; pi: number; taxes: number; insurance: number; dues: number };

export function calcDscr({ rent, pi, taxes, insurance, dues }: DscrInputs) {
  const pitia = pi + taxes + insurance + dues;
  const ratio = pitia > 0 ? rent / pitia : null;
  return { pitia, ratio, difference: rent - pitia };
}

export function money(n: number): string {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
