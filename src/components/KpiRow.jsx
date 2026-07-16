// Top KPI cards: equity, cumulative P&L, win rate, open positions.
import { fmt } from "../lib/format.js";

export default function KpiRow({ equity, summary, positionsCount, maxOpen }) {
  const pnl = summary.cumulative_pnl;
  const pnlColor = pnl >= 0 ? "var(--green)" : "var(--red)";
  const posPct = maxOpen > 0 ? (positionsCount / maxOpen) * 100 : 0;

  return (
    <section className="kpi-grid">
      <div className="kpi-card">
        <div className="kpi-label">Equity total</div>
        <div className="kpi-value">{fmt(equity, 2)} $</div>
        <div className="kpi-sub">USDT · balances incluidos</div>
      </div>

      <div className="kpi-card">
        <div className="kpi-label">P&amp;L acumulado</div>
        <div className="kpi-value" style={{ color: pnlColor }}>
          {fmt(pnl, 2, true)} $
        </div>
        <div className="kpi-sub">{summary.closed_trades} operaciones cerradas</div>
      </div>

      <div className="kpi-card">
        <div className="kpi-label">Win rate</div>
        <div className="kpi-value">{(summary.win_rate * 100).toFixed(1)}%</div>
        <div className="kpi-sub">
          <span style={{ color: "var(--green)" }}>{summary.wins}G</span>
          <span style={{ color: "var(--text3)" }}> / </span>
          <span style={{ color: "var(--red)" }}>{summary.losses}P</span>
        </div>
      </div>

      <div className="kpi-card">
        <div className="kpi-label">Posiciones abiertas</div>
        <div className="kpi-value">
          {positionsCount} / {maxOpen}
        </div>
        <div className="kpi-bar">
          <div className="kpi-bar-fill" style={{ width: `${posPct}%` }} />
        </div>
      </div>
    </section>
  );
}
