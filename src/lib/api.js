// Live API client for the future FastAPI backend.
//
// Not used yet — the dashboard runs on mock data (see mockData.js). When the
// backend exists, set USE_LIVE_API = true (or wire an env flag) and the same
// component code will consume these endpoints. Vite proxies /api to the backend
// in dev (see vite.config.js).

export const USE_LIVE_API = false;

async function getJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`${path} -> ${res.status}`);
  return res.json();
}

/** GET /api/state — live status, balances, positions, signals, summary. */
export function fetchState() {
  return getJson("/api/state");
}

/** GET /api/trades — full trade history. */
export function fetchTrades() {
  return getJson("/api/trades");
}

/** GET /api/equity — cumulative P&L curve points. */
export function fetchEquity() {
  return getJson("/api/equity");
}
