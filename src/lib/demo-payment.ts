export const DEPOSIT_RATE = 0.25;
export const depositUsd = (fromUsd: number, guests: number) => Math.round(fromUsd * guests * DEPOSIT_RATE);

export function luhn(num: string) {
  const d = num.replace(/\D/g, "");
  if (d.length < 12) return false;
  let sum = 0;
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i]);
    if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
  }
  return sum % 10 === 0;
}

export function cardBrand(num: string) {
  const d = num.replace(/\D/g, "");
  if (/^4/.test(d)) return "Visa";
  if (/^(5[1-5]|2[2-7])/.test(d)) return "Mastercard";
  if (/^3[47]/.test(d)) return "Amex";
  return "Card";
}

/** Test cards: 4000 0000 0000 0002 is always declined; any other valid number succeeds. */
export function simulateCharge(num: string): "succeeded" | "failed" {
  return num.replace(/\D/g, "") === "4000000000000002" ? "failed" : "succeeded";
}

export function expiryValid(mmYY: string, now = new Date()) {
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(mmYY);
  if (!m) return false;
  const month = Number(m[1]), year = 2000 + Number(m[2]);
  if (month < 1 || month > 12) return false;
  return new Date(year, month, 1) > now;
}
