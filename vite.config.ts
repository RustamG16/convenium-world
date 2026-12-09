import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/** Dev only: a folder in public/ (the Marketing demo) answers at its folder URL, as it does on the static host. */
const publicFolderIndex = {
  name: "public-folder-index",
  configureServer(server: { middlewares: { use(fn: (req: { url?: string }, res: unknown, next: () => void) => void): void } }) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && /^\/marketing\/?(\?.*)?$/.test(req.url)) req.url = "/marketing/index.html";
      next();
    });
  },
};

export default defineConfig({
  base: "./",
  plugins: [react(), publicFolderIndex],
  server: { port: 5180 },
  build: {
    chunkSizeWarningLimit: 1400,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules[\/](react|react-dom|scheduler)[\/]/.test(id)) return "react";
          if (id.includes("node_modules/three/") || id.includes("@react-three") || id.includes("postprocessing")) return "three";
          if (id.includes("gsap") || id.includes("lenis")) return "motion";
        },
      },
    },
  },
});
