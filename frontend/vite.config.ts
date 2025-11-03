import path from "path";

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      // Proxy API requests to your WordPress site
      "/wp-json": {
        target: "http://shopifystore.local",
        changeOrigin: true,
        secure: false,
      },
      "/wp-admin": {
        target: "http://shopifystore.local",

        changeOrigin: true,
        secure: false,
      },
    },
  },
});
