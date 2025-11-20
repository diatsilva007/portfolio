import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@css": path.resolve(__dirname, "./src/css"),
      "@js": path.resolve(__dirname, "./js"),
      "@img": path.resolve(__dirname, "./img"),
    },
  },
  server: {
    // Security headers for development
    headers: {
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "SAMEORIGIN",
      "X-XSS-Protection": "1; mode=block",
      "Referrer-Policy": "strict-origin-when-cross-origin",
    },
  },
  build: {
    // Security optimizations
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true, // Remove console.log em produção
        drop_debugger: true,
      },
    },
    sourcemap: false, // Não expor source maps em produção
  },
});
