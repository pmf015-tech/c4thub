export type PromoCode = {
  code: string;
  percent_off: number;
  max_uses: number;
  used_count: number;
  ends_at: string;
};

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const ACTIVE_PROMO: PromoCode = {
  code: "EARLYBIRD50",
  percent_off: 50,
  max_uses: 50,
  used_count: 12,
  ends_at: new Date(Date.now() + SEVEN_DAYS_MS).toISOString(),
};

export function getActivePromo(): PromoCode | null {
  if (Date.now() >= new Date(ACTIVE_PROMO.ends_at).getTime()) return null;
  if (ACTIVE_PROMO.used_count >= ACTIVE_PROMO.max_uses) return null;
  return ACTIVE_PROMO;
}
