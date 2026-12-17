import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import tsConfigPaths from "vite-tsconfig-paths";

// TanStack Start adalah framework SSR (server functions, middleware), jadi
// di-deploy ke Netlify lewat plugin resmi @netlify/vite-plugin-tanstack-start.
// Plugin ini membuat Netlify Function untuk SSR; aset statis ada di dist/client.
export default defineConfig({
  resolve: {
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      // Pakai src/server.ts (SSR error wrapper) sebagai server entry.
      server: { entry: "server" },
    }),
    netlify(),
    react(),
  ],
});
