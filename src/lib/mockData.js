// Mock data generator mirroring the future FastAPI response shape.
// Used while the dashboard is design-only. See src/lib/api.js for the live path.

/** Build a full mock snapshot: status, balances, positions, signals, trades, equity. */
export function makeMockData({ mode = "testnet", running = true } = {}) {
  const now = Date.now();
  const H = 3600e3;

  const defs = [
    ["BTC/USDT", "buy", 0.0031, 63410, 0],
    ["BTC/USDT", "sell", 0.0031, 64180, 2.39],
    ["ETH/USDT", "buy", 0.52, 1832.4, 0],
    ["ETH/USDT", "sell", 0.52, 1821.1, -5.88],
    ["SOL/USDT", "buy", 13.1, 71.22, 0],
    ["SOL/USDT", "sell", 13.1, 73.65, 31.83],
    ["BTC/USDT", "buy", 0.003, 64890, 0],
    ["BTC/USDT", "sell", 0.003, 64520, -1.11],
    ["SOL/USDT", "buy", 12.4, 74.1, 0],
    ["SOL/USDT", "sell", 12.4, 74.86, 9.42],
    ["ETH/USDT", "buy", 0.55, 1858.9, 0],
    ["ETH/USDT", "sell", 0.55, 1869.0, 5.53],
    ["BTC/USDT", "buy", 0.0031, 64000, 0],
  ];
  const trades = [];
  let cum = 0;
  defs.forEach((d, i) => {
    cum += d[4];
    trades.push({
      timestamp: new Date(now - (defs.length - i) * 2.6 * H).toISOString(),
      symbol: d[0],
      side: d[1],
      amount: d[2],
      price: d[3],
      realized_pnl: d[4],
      cumulative_pnl: Math.round(cum * 100) / 100,
    });
  });

  const steps = [
    0, -1.2, 2.39, 1.1, -3.5, -5.9, -3.49, -6.1, -4.2, 2.4, 12.8, 28.34, 26.1,
    29.9, 31.23, 30.1, 39.5, 37.9, 41.1, 42.18,
  ];
  const equityCurve = steps.map((v, i) => ({
    timestamp: new Date(now - (steps.length - i) * 1.7 * H).toISOString(),
    cumulative_pnl: v,
  }));

  return {
    status: {
      mode,
      running,
      strategy: "trend_pullback",
      timeframe: "15m",
      symbols: ["BTC/USDT", "ETH/USDT", "SOL/USDT"],
      max_open_positions: 3,
      poll_seconds: 60,
      last_update: new Date(now).toISOString(),
    },
    balances: { USDT: 9985.03 },
    equity: 10120.55,
    positions: [
      {
        symbol: "BTC/USDT",
        amount: 0.0031,
        entry_price: 64000,
        current_price: 64250,
        stop_loss: 63200,
        take_profit: 65600,
        highest_price: 64300,
        unrealized_pnl: 0.78,
        unrealized_pnl_pct: 0.39,
      },
    ],
    signals: [
      { symbol: "BTC/USDT", type: "HOLD", reason: "no_setup", price: 64250, rsi: 47.64, ema: 64233.06, uptrend: true },
      { symbol: "ETH/USDT", type: "SELL", reason: "trend_broken", price: 1875.01, rsi: 46.24, ema: 1877.45, uptrend: false },
      { symbol: "SOL/USDT", type: "BUY", reason: "uptrend_pullback", price: 75.86, rsi: 33.1, ema: 74.9, uptrend: true },
    ],
    summary: { closed_trades: 12, wins: 7, losses: 5, win_rate: 0.583, total_pnl: 42.18, cumulative_pnl: 42.18 },
    trades,
    equityCurve,
  };
}

/**
 * Return a shallow-jittered copy of the data to simulate a live tick
 * (prices, RSI and unrealized P&L wiggle). Design-only helper.
 */
export function jitter(data) {
  const d = JSON.parse(JSON.stringify(data));
  const j = (p) => Math.round(p * (1 + (Math.random() - 0.5) * 0.0016) * 100) / 100;
  d.signals.forEach((sig) => {
    sig.price = j(sig.price);
    sig.rsi = Math.min(95, Math.max(5, sig.rsi + (Math.random() - 0.5) * 3));
  });
  d.positions.forEach((p) => {
    p.current_price = j(p.current_price);
    p.unrealized_pnl = Math.round((p.current_price - p.entry_price) * p.amount * 100) / 100;
    p.unrealized_pnl_pct = Math.round((p.current_price / p.entry_price - 1) * 10000) / 100;
  });
  d.equity = Math.round((10120.55 + (Math.random() - 0.5) * 8) * 100) / 100;
  return d;
}
