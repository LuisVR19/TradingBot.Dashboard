// Number/date formatting helpers shared across the dashboard.

/**
 * Format a number with a fixed number of decimals.
 * Uses a real minus sign, optional leading + for positives, and locale grouping.
 */
export function fmt(v, dec = 2, sign = false) {
  if (v == null || Number.isNaN(v)) return "—";
  const s = Math.abs(v).toLocaleString("en-US", {
    minimumFractionDigits: dec,
    maximumFractionDigits: dec,
  });
  return (v < 0 ? "−" : sign && v > 0 ? "+" : "") + s;
}

/** Pick a sensible number of decimals based on the price magnitude. */
export function decimalsFor(price) {
  return price > 1000 ? 2 : price > 10 ? 2 : 4;
}

/** Format a base-asset amount, trimming trailing zeros. */
export function fmtAmount(v) {
  return fmt(v, 6).replace(/0+$/, "").replace(/\.$/, "");
}

/** Compact local date-time, e.g. "16/07 13:40". */
export function fmtDateTime(ts) {
  return new Date(ts).toLocaleString([], {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Human "hace Xs / Xm Ys" string from a seconds count. */
export function agoLabel(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return "hace " + (s < 60 ? s + "s" : Math.floor(s / 60) + "m " + (s % 60) + "s");
}
