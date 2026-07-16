// Per-symbol signal cards: BUY/SELL/HOLD badge, reason, price/EMA, RSI meter.
import { fmt, decimalsFor } from "../lib/format.js";

const REASONS = {
  no_setup: "Sin setup — esperando condiciones",
  trend_broken: "Tendencia rota — salir de la posición",
  uptrend_pullback: "Pullback en tendencia alcista — oportunidad de entrada",
  stop_loss: "Stop-loss alcanzado",
  take_profit: "Take-profit alcanzado",
  trailing_stop: "Trailing stop activado",
};

function badgeStyle(type) {
  if (type === "BUY") return { background: "var(--green-dim)", color: "var(--green)" };
  if (type === "SELL") return { background: "var(--red-dim)", color: "var(--red)" };
  return { background: "var(--gray-dim)", color: "var(--gray)" };
}

function SignalCard({ s }) {
  const dec = decimalsFor(s.price);
  const rsiColor = s.rsi < 35 ? "var(--green)" : s.rsi > 70 ? "var(--red)" : "var(--text2)";
  const rsiPct = Math.min(99, Math.max(1, s.rsi)).toFixed(1);
  const trendColor = s.uptrend ? "var(--green)" : "var(--red)";

  return (
    <div className="signal-card">
      <div className="signal-head">
        <span className="signal-sym">{s.symbol}</span>
        <span className="signal-trend" style={{ color: trendColor }} title="Tendencia">
          {s.uptrend ? "↗" : "↘"}
        </span>
        <span className="signal-badge" style={badgeStyle(s.type)}>
          {s.type}
        </span>
      </div>

      <div className="signal-reason">{REASONS[s.reason] || s.reason}</div>

      <div className="signal-metrics">
        <span>
          <span className="muted">Precio </span>
          {fmt(s.price, dec)}
        </span>
        <span>
          <span className="muted">EMA </span>
          {fmt(s.ema, dec)}
        </span>
      </div>

      <div>
        <div className="rsi-row">
          <span>RSI</span>
          <span className="mono" style={{ color: rsiColor }}>
            {s.rsi.toFixed(1)}
          </span>
        </div>
        <div className="rsi-bar">
          <div className="rsi-zone-buy" />
          <div className="rsi-zone-sell" />
          <div className="rsi-marker" style={{ left: `${rsiPct}%`, background: rsiColor }} />
        </div>
        <div className="rsi-scale">
          <span>0</span>
          <span>35</span>
          <span>70</span>
          <span>100</span>
        </div>
      </div>
    </div>
  );
}

export default function SignalsGrid({ signals }) {
  return (
    <section>
      <div className="section-title">Señales por moneda</div>
      <div className="signals-grid">
        {signals.map((s) => (
          <SignalCard key={s.symbol} s={s} />
        ))}
      </div>
    </section>
  );
}
