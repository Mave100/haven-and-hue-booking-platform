export const RATES = {
  one: { name: "One Bedroom", priceKobo: 5_000_000, originalKobo: 5_800_000 },
  two: { name: "Two Bedroom", priceKobo: 7_000_000, originalKobo: null as number | null },
} as const;
export type AptKey = keyof typeof RATES;
export const fmtNGN = (kobo: number) => "₦" + Math.round(kobo / 100).toLocaleString("en-NG");
export function quote(apt: AptKey, checkIn: string, checkOut: string) {
  const nights = Math.round((Date.parse(checkOut) - Date.parse(checkIn)) / 86_400_000);
  if (!Number.isFinite(nights) || nights <= 0) return { error: "Check-out must be after check-in." };
  const r = RATES[apt];
  return { apt, name: r.name, nights, nightlyKobo: r.priceKobo,
    totalKobo: nights * r.priceKobo,
    savingsKobo: r.originalKobo ? (r.originalKobo - r.priceKobo) * nights : 0 };
}
