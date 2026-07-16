// Banners for disconnected / bot-stopped states.

export function DisconnectedNotice() {
  return (
    <div className="notice-disconnected">
      <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
        <path d="M7.5 1 14 13H1L7.5 1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M7.5 5.5v3.5M7.5 10.8v.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      Sin conexión con el bot — reintentando…
    </div>
  );
}

export function StoppedNotice() {
  return (
    <div className="notice-stopped">
      Bot detenido — los datos no se están actualizando.
    </div>
  );
}
