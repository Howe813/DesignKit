import { defineConfig } from "vite";
export default defineConfig({
  server: {
    watch: { ignored: ["**/research/**", "**/coverage/**", "**/evidence/**"] },
    fs: {
      deny: ["**/.env*", "**/.git/**", "**/research/**", "**/coverage/**"],
    },
  },
  build: { rollupOptions: { input: ["index.html", "native.html"] } },
});
