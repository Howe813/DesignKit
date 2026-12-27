import { defineConfig } from "vite";
import fixtures from "./scripts/local-fixtures.mjs";
export default defineConfig({
  plugins: [fixtures],
  server: {
    watch: { ignored: ["**/research/**", "**/coverage/**", "**/evidence/**"] },
    fs: {
      deny: ["**/.env*", "**/.git/**", "**/research/**", "**/coverage/**"],
    },
  },
  build: { rollupOptions: { input: ["index.html", "native.html"] } },
});
