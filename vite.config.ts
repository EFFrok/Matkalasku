import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const isDesktop = Boolean(process.env.TAURI_ENV_PLATFORM);

export default defineConfig({
  plugins: [react()],
  base: isDesktop ? "./" : "/",
  server: {
    host: "127.0.0.1",
    port: 5174,
    strictPort: true,
  },
  clearScreen: false,
});
