import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { visualizer } from "rollup-plugin-visualizer";

import compression from "vite-plugin-compression";

export default defineConfig({
  plugins: [
    react(),

    visualizer({
      open: true,
    }),

    compression(),
  ],

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("react") ||
            id.includes("react-dom") ||
            id.includes("react-router-dom")
          ) {
            return "reactVendor";
          }
        },
      },
    },
  },
});
