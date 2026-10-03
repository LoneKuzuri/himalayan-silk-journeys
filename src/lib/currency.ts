import { useEffect, useState } from "react";

/** Fixed conversion table: 1 USD = rate. Update these values manually. */
export const CURRENCIES = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.79 },
  AUD: { symbol: "A$", rate: 1.52 },
} as const;

export type Currency = keyof typeof CURRENCIES;
const KEY = "himavat-currency";
const EVT = "himavat-currency-change";

export function formatPrice(usd: number, c: Currency) {
  const { symbol, rate } = CURRENCIES[c];
  return `${symbol}${(Math.round((usd * rate) / 10) * 10).toLocaleString("en-US")}`;
}

export function useCurrency() {
  const [currency, setState] = useState<Currency>("USD");
  useEffect(() => {
    const read = () => {
      const v = localStorage.getItem(KEY);
      if (v && v in CURRENCIES) setState(v as Currency);
    };
    read();
    window.addEventListener(EVT, read);
    window.addEventListener("storage", read);
    return () => { window.removeEventListener(EVT, read); window.removeEventListener("storage", read); };
  }, []);
  const setCurrency = (c: Currency) => {
    localStorage.setItem(KEY, c);
    window.dispatchEvent(new Event(EVT));
  };
  return { currency, setCurrency, format: (usd: number) => formatPrice(usd, currency) };
}
