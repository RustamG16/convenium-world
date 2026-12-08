import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { port: 5180 },
  build: {
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three/") || id.includes("@react-three") || id.includes("postprocessing")) return "three";
          if (id.includes("gsap") || id.includes("lenis")) return "motion";
        },
      },
    },
  },
});
