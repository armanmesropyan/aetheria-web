import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import config from "./src/config.json";
import meta from "./src/meta.json";
export default defineConfig({
  base: new URL(config.siteUrl).pathname,
  plugins: [react(), tailwind()],
  build: {
    rollupOptions: {
      input: Object.keys(meta).map((p) =>
        p ? p + "/index.html" : "index.html",
      ),
    },
  },
});
