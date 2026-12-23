/** Indian number format, e.g. 452500 -> "4,52,500" */
export const inr = (n: number | null | undefined) => (n == null ? '—' : Math.round(n).toLocaleString('en-IN'));
/** Rs per quintal -> Rs per kg */
export const perKg = (q: number | null | undefined) => (q == null ? '—' : (q / 100).toFixed(2));
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_HI = ['जनवरी', 'फरवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
export const dateEn = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
export const dateHi = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MONTHS_HI[m - 1]} ${y}`; };
export const change = (now: number, prev: number | null | undefined) => {
  if (prev == null || !prev) return null;
  const diff = now - prev;
  return { diff, pct: (diff / prev) * 100 };
};

/** Latest price against the report nearest to 7 days earlier (5-9 days back), or null when there is none. */
export function weekMove(pts: { date: string; modal: number }[]) {
  if (pts.length < 2) return null;
  const last = pts[pts.length - 1], day = (s: string) => Date.parse(s + 'T00:00:00Z') / 864e5;
  const old = pts.map((p) => ({ p, ago: day(last.date) - day(p.date) })).filter((x) => x.ago >= 5 && x.ago <= 9).sort((a, b) => Math.abs(a.ago - 7) - Math.abs(b.ago - 7))[0];
  if (!old || !old.p.modal) return null;
  const diff = last.modal - old.p.modal, pct = (diff / old.p.modal) * 100;
  return { diff, pct, dir: Math.abs(pct) < 1 ? 0 : Math.sign(diff), from: old.p, to: last };
}
