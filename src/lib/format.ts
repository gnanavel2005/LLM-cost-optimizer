export const usd = (n: number): string => {
  const abs = Math.abs(n);
  const digits = abs >= 100 ? 0 : 2;
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: digits, minimumFractionDigits: digits });
};
export const usdCompact = (n: number): string =>
  Math.abs(n) >= 10000
    ? "$" + Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n)
    : usd(n);
export const num = (n: number): string => n.toLocaleString("en-US");
