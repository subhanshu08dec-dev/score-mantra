// Vercel keeps the default (Turbopack) build, which works there.
// Hostinger's shared server kills Turbopack's CSS helper process, so elsewhere we use webpack.
import { spawnSync } from "node:child_process";

const args = ["next", "build"];
if (!process.env.VERCEL) args.push("--webpack");
console.log(`[build] ${process.env.VERCEL ? "Vercel: Turbopack" : "Not Vercel: webpack"}`);
const r = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
process.exit(r.status ?? 1);
