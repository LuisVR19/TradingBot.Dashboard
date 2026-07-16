// Open positions table with a visual stop <-> take-profit price bar.
import { fmt, fmtAmount, decimalsFor } from "../lib/format.js";

function positionRow(p) {
  const range = p.take_profit - p.stop_loss;
  const barPct = Math.min(98, Math.max(2, ((p.current_price - p.stop_loss) / range) * 100));
  const dec = decimalsFor(p.current_price);
  const pnlColor = p.unrealized_pnl >= 0 ? "var(--green)" : "var(--red)";
  return { p, barPct, dec, pnlColor };
}

export default function PositionsTable({ positions }) {
  const rows = positions.map(positionRow);

  return (
    <section className="panel">
      <div className="panel-head">Posiciones abiertas</div>
      {rows.length === 0 ? (
        <div className="empty-state">Sin posiciones abiertas</div>
      ) : (
        <div className="table-wrap">
          <table className="data" style={{ minWidth: 820 }}>
            <thead>
              <tr>
                <th className="left">Moneda</th>
                <th>Cantidad</th>
                <th>Entrada</th>
                <th>Actual</th>
                <th style={{ textAlign: "center", minWidth: 170 }}>Stop ⟷ Take</th>
                <th>Stop-loss</th>
                <th>Take-profit</th>
                <th>P&amp;L flotante</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ p, barPct, dec, pnlColor }) => (
                <tr key={p.symbol} className="mono">
                  <td className="left" style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600, color: "var(--text)" }}>
                    {p.symbol}
                  </td>
                  <td>{fmtAmount(p.amount)}</td>
                  <td>{fmt(p.entry_price, dec)}</td>
                  <td style={{ color: "var(--text)" }}>{fmt(p.current_price, dec)}</td>
                  <td>
                    <div className="sltp-bar">
                      <div className="sltp-marker" style={{ left: `${barPct.toFixed(1)}%` }} />
                    </div>
                  </td>
                  <td style={{ color: "var(--red)" }}>{fmt(p.stop_loss, dec)}</td>
                  <td style={{ color: "var(--green)" }}>{fmt(p.take_profit, dec)}</td>
                  <td style={{ fontWeight: 600, color: pnlColor }}>
                    {fmt(p.unrealized_pnl, 2, true)} $
                    <span style={{ fontSize: 11.5, opacity: 0.85 }}>
                      {" "}
                      ({fmt(p.unrealized_pnl_pct, 2, true)}%)
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
