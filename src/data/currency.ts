// Static USD→VND conversion for Vietnamese display approximations.
//
// Deliberately not a live FX call: the page is prerendered and cacheable, and a
// network-dependent rate would fail offline and drift silently between builds.
// The rate is dated and cited so every converted figure is auditable; refresh
// this constant (and `verifiedAt`) in the same pass that revisits content.
//
// Source: State Bank of Vietnam daily central reference rate, 2026-11-30
// (VietnamPlus/VNA). Commercial-bank buy/sell that morning: 25,650 / 26,030.
export const USD_TO_VND_RATE = 25682;
export const RATE_VERIFIED_AT = '2026-11-30';
export const RATE_SOURCE =
  'https://en.vietnamplus.vn/reference-exchange-rate-down-5-vnd-at-weeks-beginning-post356261.vnp';

/** Human-readable provenance for the rate, used as the VND tooltip. */
export const USD_TO_VND_NOTE = (() => {
  const [year, month, day] = RATE_VERIFIED_AT.split('-');
  return `Quy đổi theo tỷ giá tham chiếu ${USD_TO_VND_RATE.toLocaleString('vi-VN')} ₫/USD ngày ${day}/${month}/${year}.`;
})();

/** Round a VND amount to a readable short form (whole millions / thousands). */
function vndAt(amount: number): string {
  if (amount >= 1_000_000) return `${Math.round(amount / 1_000_000)} triệu ₫`;
  if (amount >= 1_000) return `${Math.round(amount / 1_000)} nghìn ₫`;
  return `${Math.round(amount)} ₫`;
}

/** Range in triệu, sharing the unit once: "22–36 triệu ₫". */
function vndRange(low: number, high: number): string {
  const millions = (n: number) => (n / 1_000_000).toFixed(0);
  if (low >= 1_000_000 && high >= 1_000_000) return `${millions(low)}–${millions(high)} triệu ₫`;
  return `${vndAt(low)}–${vndAt(high)}`;
}

const MONTHLY_RANGE = /^\$([\d,]+)\s*[–-]\s*\$([\d,]+)\s*\/mo$/;

/**
 * Vietnamese replacement for a canonical monthly USD cost range: converts
 * "$850 – $1,400/mo" to "≈ 22–36 triệu ₫/tháng". Returns undefined for anything
 * that is not a clean two-ended USD range, so malformed or missing metadata
 * degrades to the caller's fallback instead of guessing.
 */
export function costToVndRange(cost?: string): string | undefined {
  if (!cost) return undefined;
  const match = MONTHLY_RANGE.exec(cost.trim());
  if (!match) return undefined;
  const lowUsd = Number(match[1].replaceAll(',', ''));
  const highUsd = Number(match[2].replaceAll(',', ''));
  if (!Number.isFinite(lowUsd) || !Number.isFinite(highUsd)) return undefined;
  return `≈ ${vndRange(lowUsd * USD_TO_VND_RATE, highUsd * USD_TO_VND_RATE)}/tháng`;
}
