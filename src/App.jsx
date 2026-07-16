// Dashboard root.
// Tries the live FastAPI backend first (fetchState/fetchTrades/fetchEquity).
// If it is unreachable, it falls back to mock data so the design still runs
// standalone. The child components are identical in both modes.
import { useEffect, useRef, useState } from "react";
import TopBar from "./components/TopBar.jsx";
import { DisconnectedNotice, StoppedNotice } from "./components/Notices.jsx";
import Skeletons from "./components/Skeletons.jsx";
import KpiRow from "./components/KpiRow.jsx";
import PositionsTable from "./components/PositionsTable.jsx";
import SignalsGrid from "./components/SignalsGrid.jsx";
import EquityChart from "./components/EquityChart.jsx";
import TradesTable from "./components/TradesTable.jsx";
import { makeMockData, jitter } from "./lib/mockData.js";
import { fetchState, fetchTrades, fetchEquity } from "./lib/api.js";
import { agoLabel } from "./lib/format.js";

export default function App() {
  const [data, setData] = useState(null);
  const [theme, setTheme] = useState("dark");
  const [filter, setFilter] = useState("Todas");
  const [sortDesc, setSortDesc] = useState(true);
  const [now, setNow] = useState(Date.now());
  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [disconnected, setDisconnected] = useState(false);
  const sourceRef = useRef(null); // "live" | "mock", decided at startup

  useEffect(() => {
    let alive = true;

    // Pull a live snapshot; `full` also refreshes trades + equity history.
    async function pullLive(full) {
      try {
        const state = await fetchState();
        let extra = {};
        if (full) {
          const [trades, equityCurve] = await Promise.all([
            fetchTrades(),
            fetchEquity(),
          ]);
          extra = { trades, equityCurve };
        }
        if (!alive) return true;
        setDisconnected(false);
        setLastUpdate(Date.now());
        setData((prev) => ({
          ...(prev || {}),
          ...state,
          trades: extra.trades ?? prev?.trades ?? [],
          equityCurve: extra.equityCurve ?? prev?.equityCurve ?? [],
        }));
        return true;
      } catch {
        return false;
      }
    }

    // Startup: try live once; otherwise fall back to mock data.
    (async () => {
      const ok = await pullLive(true);
      if (!alive) return;
      sourceRef.current = ok ? "live" : "mock";
      if (!ok) {
        setData(makeMockData());
        setLastUpdate(Date.now());
      }
    })();

    const clock = setInterval(() => setNow(Date.now()), 1000);
    let ticks = 0;
    const tick = setInterval(async () => {
      if (sourceRef.current === "live") {
        ticks += 1;
        const ok = await pullLive(ticks % 6 === 0); // full refresh ~every 30s
        if (!ok && alive) setDisconnected(true);
      } else if (sourceRef.current === "mock") {
        setData((d) => (d ? jitter(d) : d));
        setLastUpdate(Date.now());
      }
    }, 5000);

    return () => {
      alive = false;
      clearInterval(clock);
      clearInterval(tick);
    };
  }, []);

  // Reflect the theme on <body> so the CSS variables switch.
  useEffect(() => {
    document.body.classList.toggle("light", theme !== "dark");
  }, [theme]);

  const status = data?.status;
  const mode = status?.mode ?? "testnet";
  const running = status?.running ?? true;
  const strategyLabel = status ? `${status.strategy} · ${status.timeframe}` : "…";
  const agoSeconds = (now - lastUpdate) / 1000;

  return (
    <div className="app">
      <TopBar
        mode={mode}
        running={running}
        strategyLabel={strategyLabel}
        lastUpdateAgo={agoLabel(agoSeconds)}
        theme={theme}
        onToggleTheme={() =>
          setTheme((t) => (t === "dark" ? "light" : "dark"))
        }
      />

      {disconnected && <DisconnectedNotice />}
      {data && !running && !disconnected && <StoppedNotice />}

      {!data ? (
        <Skeletons />
      ) : (
        <main className="main">
          <KpiRow
            equity={data.equity}
            summary={data.summary}
            positionsCount={data.positions.length}
            maxOpen={data.status.max_open_positions}
          />
          <PositionsTable positions={data.positions} />
          <SignalsGrid signals={data.signals} />
          <EquityChart
            equityCurve={data.equityCurve}
            cumulativePnl={data.summary.cumulative_pnl}
          />
          <TradesTable
            trades={data.trades}
            symbols={data.status.symbols}
            filter={filter}
            onFilter={setFilter}
            sortDesc={sortDesc}
            onToggleSort={() => setSortDesc((v) => !v)}
          />
          <footer className="footer">
            solo lectura · el dashboard no envía órdenes · refresco cada 5s
          </footer>
        </main>
      )}
    </div>
  );
}
