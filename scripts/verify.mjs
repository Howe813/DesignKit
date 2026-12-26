import { fileURLToPath } from "node:url";
// No previous reports are consumed. The default run serves only the built manual.
if (process.argv.length === 2)
  process.argv.push(
    "--handbook",
    fileURLToPath(new URL("../site/", import.meta.url)),
  );
await import("../skills/designkit/scripts/live/live.mjs");
