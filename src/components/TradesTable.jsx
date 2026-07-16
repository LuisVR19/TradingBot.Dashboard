// Trade history table with per-symbol filter chips and date sorting.
import { useMemo } from "react";
import { fmt, fmtAmount, decimalsFor, fmtDateTime } from "../lib/format.js";

export default function TradesTable({
  trades,
  symbols,
  filter,
  onFilter,
  sortDesc,
  onToggleSort,
}) {
  const chips = ["Todas", ...symbols];

  const rows = useMemo(() => {
    return trades
      .filter((t) => filter === "Todas" || t.symbol === filter)
      .slice()
      .sort((a, b) =>
        sortDesc
          ? new Date(b.timestamp) - new Date(a.timestamp)
          : new Date(a.timestamp) - new Date(b.timestamp)
      );
  }, [trades, filter, sortDesc]);

  return (
    <section className="panel">
      <div className="panel-head">
        <span>Histórico de operaciones</span>
        <div className="chips">
          {chips.map((sym) => (
            <button
              key={sym}
              className={"chip" + (sym === filter ? " active" : "")}
              onClick={() => onFilter(sym)}
            >
              {sym === "Todas" ? "Todas" : sym.split("/")[0]}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="empty-state">Aún no hay operaciones</div>
      ) : (
        <div className="table-wrap">
          <table className="data" style={{ minWidth: 760 }}>
            <thead>
              <tr>
                <th className="left sortable" onClick={onToggleSort}>
                  Fecha {sortDesc ? "↓" : "↑"}
                </th>
                <th className="left">Moneda</th>
                <th className="left">Lado</th>
                <th>Cantidad</th>
                <th>Precio</th>
                <th>P&amp;L realizado</th>
                <th>P&amp;L acumulado</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t, i) => {
                const dec = decimalsFor(t.price);
                const isBuy = t.side === "buy";
                const pnlColor =
                  t.realized_pnl > 0
                    ? "var(--green)"
                    : t.realized_pnl < 0
                    ? "var(--red)"
                    : "var(--text3)";
                return (
                  <tr key={i} className="mono">
                    <td className="left" style={{ color: "var(--text2)", fontSize: 12 }}>
                      {fmtDateTime(t.timestamp)}
                    </td>
                    <td className="left" style={{ fontFamily: "'IBM Plex Sans', sans-serif", fontWeight: 600, fontSize: 12.5, color: "var(--text)" }}>
                      {t.symbol}
                    </td>
                    <td className="left">
                      <span
                        className="tag"
                        style={{
                          background: isBuy ? "var(--green-dim)" : "var(--red-dim)",
                          color: isBuy ? "var(--green)" : "var(--red)",
                        }}
                      >
                        {isBuy ? "BUY" : "SELL"}
                      </span>
                    </td>
                    <td>{fmtAmount(t.amount)}</td>
                    <td>{fmt(t.price, dec)}</td>
                    <td style={{ fontWeight: 600, color: pnlColor }}>
                      {t.realized_pnl === 0 ? "—" : fmt(t.realized_pnl, 2, true)}
                    </td>
                    <td style={{ color: t.cumulative_pnl >= 0 ? "var(--green)" : "var(--red)" }}>
                      {fmt(t.cumulative_pnl, 2, true)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
