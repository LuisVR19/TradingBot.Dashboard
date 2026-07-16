// Sticky header: logo, mode badge (TESTNET/LIVE), run status, strategy, theme.

function Logo() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <rect x="1" y="1" width="20" height="20" rx="5" stroke="var(--green)" strokeWidth="1.5" />
      <path
        d="M5 13.5 9 9l3 3 5-6"
        stroke="var(--green)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TopBar({
  mode,
  running,
  strategyLabel,
  lastUpdateAgo,
  theme,
  onToggleTheme,
}) {
  const isLive = mode === "live";
  return (
    <header className="topbar">
      <div className="brand">
        <Logo />
        <span className="brand-name">TradingBot</span>
      </div>

      {isLive ? (
        <span className="badge badge-live">● LIVE — DINERO REAL</span>
      ) : (
        <span className="badge badge-testnet">TESTNET</span>
      )}

      {running ? (
        <span className="status">
          <span className="status-dot active" />
          Activo
        </span>
      ) : (
        <span className="status" style={{ color: "var(--text3)" }}>
          <span className="status-dot stopped" />
          Detenido
        </span>
      )}

      <span className="strategy-label">{strategyLabel}</span>
      <span className="last-update">actualizado {lastUpdateAgo}</span>
      <button className="theme-btn" onClick={onToggleTheme} title="Cambiar tema">
        {theme === "dark" ? "☾" : "☀"}
      </button>
    </header>
  );
}
