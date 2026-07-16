# TradingBot Dashboard (React)

Dashboard del bot de trading. **Por ahora solo diseño**: corre con datos
simulados (mock) que imitan la forma exacta de la futura API. Más adelante se
conecta a FastAPI y consume datos reales sin tocar los componentes.

Diseño original: proyecto "Dashboard del Trading Bot" de Claude Design.

## Requisitos
- Node.js 18+ (probado con Node 22).

## Instalar y correr
```bash
cd C:\Projects\Personal\TradingBot.Dashboard
npm install
npm run dev
```
Abre la URL que muestra Vite (por defecto http://localhost:5173).

Build de producción:
```bash
npm run build      # genera dist/
npm run preview    # sirve el build para revisarlo
```

## Qué muestra
- **Barra superior**: badge TESTNET/LIVE, estado activo/detenido, estrategia,
  último update, toggle de tema (oscuro/claro).
- **KPIs**: equity, P&L acumulado, win rate, posiciones abiertas.
- **Posiciones abiertas**: tabla con barra visual stop ⟷ take y P&L flotante.
- **Señales por moneda**: BUY/SELL/HOLD, RSI con medidor, EMA, tendencia.
- **Gráfico de P&L acumulado**: línea con tooltip al pasar el mouse.
- **Histórico de operaciones**: tabla con filtro por moneda y orden por fecha.

## Estructura
```
index.html
vite.config.js          proxy /api -> http://127.0.0.1:8000 (backend futuro)
src/
  main.jsx              punto de entrada React
  App.jsx              orquestador: estado, timers, layout
  index.css           tema (dark/light) + estilos de componentes
  lib/
    format.js         helpers de formato (números, fechas)
    mockData.js       datos simulados + jitter (tick en vivo falso)
    api.js            cliente de la API real (para cuando exista FastAPI)
  components/
    TopBar.jsx  Notices.jsx  Skeletons.jsx  KpiRow.jsx
    PositionsTable.jsx  SignalsGrid.jsx  EquityChart.jsx  TradesTable.jsx
```

## Conectar a datos reales (siguiente paso)
1. Crear la API FastAPI en el bot con `/api/state`, `/api/trades`, `/api/equity`
   (ver `DESIGN_PROMPT.md` del proyecto del bot para el contrato exacto).
2. En `src/lib/api.js` poner `USE_LIVE_API = true`.
3. En `App.jsx`, reemplazar el wiring de `makeMockData()/jitter()` por
   `fetchState()/fetchTrades()/fetchEquity()`. Los componentes no cambian.

El proxy de Vite ya envía `/api/*` al backend en `127.0.0.1:8000` durante el
desarrollo.
