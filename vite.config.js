import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dev server proxies /api to the future FastAPI backend so the same fetch
// calls work in production and in local development without CORS setup.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
});
