import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  build: {
    rollupOptions: {
      treeshake: true,
      input: {
        main: resolve(__dirname, "index.html"),
        background: resolve(__dirname, "public/background.js"),
      },
      output: {
        entryFileNames: (chunkInfo) => {
          return chunkInfo.name === "background"
            ? "[name].js"
            : "assets/sharinganna-script.js";
        },
        assetFileNames: `assets/sharinganna.[ext]`,
        chunkFileNames: `assets/sharinganna-chunk.js`,
      },
    },
    outDir: "sharinganNa",
  },
});
