// Cumulative P&L line chart (inline SVG) with a hover crosshair + tooltip.
import { useMemo, useRef, useState } from "react";
import { fmt, fmtDateTime } from "../lib/format.js";

const W = 800;
const H = 220;
const PAD = 10;
const GREEN = "var(--green)";
const RED = "var(--red)";

export default function EquityChart({ equityCurve, cumulativePnl }) {
  const svgRef = useRef(null);
  const [hover, setHover] = useState(null);
  const pnlColor = cumulativePnl >= 0 ? GREEN : RED;

  const chart = useMemo(() => {
    if (!equityCurve || equityCurve.length < 2) {
      return { pts: [], path: "", areaPath: "", zeroY: H / 2, zeroOffset: "50%" };
    }
    const vals = equityCurve.map((e) => e.cumulative_pnl);
    const mn = Math.min(0, ...vals);
    const mx = Math.max(0.001, ...vals);
    const y = (v) => PAD + ((mx - v) / (mx - mn)) * (H - 2 * PAD);
    const x = (i) => (i / (equityCurve.length - 1)) * W;
    const pts = equityCurve.map((e, i) => ({
      x: x(i),
      y: y(e.cumulative_pnl),
      v: e.cumulative_pnl,
      ts: e.timestamp,
    }));
    const path = "M" + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L");
    const zeroY = y(0);
    const areaPath = `${path} L${W} ${zeroY.toFixed(1)} L0 ${zeroY.toFixed(1)} Z`;
    return { pts, path, areaPath, zeroY, zeroOffset: `${((zeroY / H) * 100).toFixed(2)}%` };
  }, [equityCurve]);

  const { pts } = chart;
  const hp = hover != null && pts[hover] ? pts[hover] : null;

  function onMove(e) {
    if (!pts.length || !svgRef.current) return;
    const r = svgRef.current.getBoundingClientRect();
    const fx = ((e.clientX - r.left) / r.width) * W;
    let best = 0;
    let bestDist = Infinity;
    pts.forEach((p, i) => {
      const d = Math.abs(p.x - fx);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    if (best !== hover) setHover(best);
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <span>P&amp;L acumulado</span>
        <span className="mono" style={{ fontSize: 12, color: pnlColor, fontWeight: 400 }}>
          {fmt(cumulativePnl, 2, true)} USDT
        </span>
      </div>
      <div className="chart-wrap" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        <svg
          ref={svgRef}
          className="chart-svg"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="tb-line" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GREEN} />
              <stop offset={chart.zeroOffset} stopColor={GREEN} />
              <stop offset={chart.zeroOffset} stopColor={RED} />
              <stop offset="100%" stopColor={RED} />
            </linearGradient>
            <linearGradient id="tb-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={GREEN} stopOpacity=".18" />
              <stop offset={chart.zeroOffset} stopColor={GREEN} stopOpacity=".02" />
              <stop offset={chart.zeroOffset} stopColor={RED} stopOpacity=".02" />
              <stop offset="100%" stopColor={RED} stopOpacity=".18" />
            </linearGradient>
          </defs>
          <line
            x1="0"
            x2={W}
            y1={chart.zeroY}
            y2={chart.zeroY}
            stroke="var(--border2)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path d={chart.areaPath} fill="url(#tb-fill)" />
          <path d={chart.path} fill="none" stroke="url(#tb-line)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          {hp && (
            <>
              <line x1={hp.x} x2={hp.x} y1="0" y2={H} stroke="var(--text3)" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx={hp.x} cy={hp.y} r="4" fill={hp.v >= 0 ? GREEN : RED} stroke="var(--panel)" strokeWidth="2" />
            </>
          )}
        </svg>

        {hp && (
          <div
            className="chart-tip"
            style={{
              left: `${((hp.x / W) * 100).toFixed(1)}%`,
              transform: hp.x > W * 0.72 ? "translateX(-105%)" : "translateX(8px)",
            }}
          >
            <div style={{ color: "var(--text3)" }}>{fmtDateTime(hp.ts)}</div>
            <div style={{ fontWeight: 600, color: hp.v >= 0 ? GREEN : RED }}>
              {fmt(hp.v, 2, true)} USDT
            </div>
          </div>
        )}

        <div className="chart-axis">
          <span>{pts.length ? fmtDateTime(pts[0].ts) : ""}</span>
          <span>{pts.length ? fmtDateTime(pts[pts.length - 1].ts) : ""}</span>
        </div>
      </div>
    </section>
  );
}
