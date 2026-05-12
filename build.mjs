import { spawnSync } from "node:child_process";
import { build } from "vite";

const typecheck = spawnSync(process.execPath, ["node_modules/typescript/bin/tsc", "--noEmit"], {
  stdio: "inherit",
  shell: false,
});

if (typecheck.status !== 0) {
  process.exit(typecheck.status ?? 1);
}

await build({
  configFile: "vite.config.js",
  configLoader: "runner",
});
