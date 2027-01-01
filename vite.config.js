import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/Issa-s_Portfolio/",
  // Bundle everything for the prerender step so Node never resolves browser packages.
  ssr: { noExternal: true },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    rollupOptions: {
      output: {
        // Better asset handling
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
});
