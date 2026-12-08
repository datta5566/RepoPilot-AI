import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const html = readFileSync("index.html", "utf8");
const ids = ["url", "load", "tree", "analysis", "view", "runner", "onlineTools", "launchRuntime", "runPython"];
for (const id of ids) {
  if (!html.includes('id="' + id + '"')) {
    console.error("Missing required UI element:", id);
    process.exit(1);
  }
}
if (!html.includes('sandbox="allow-scripts"')) {
  console.error("Preview iframe must retain its sandbox attribute.");
  process.exit(1);
}
const scripts = [...html.matchAll(/<script(?![^>]*\\bsrc=)[^>]*>([\\s\\S]*?)<\\/script>/gi)].map(m => m[1]).filter(Boolean);
if (!scripts.length) {
  console.error("No inline application script found.");
  process.exit(1);
}
const file = join(tmpdir(), "re popilot-frontend-check.js");
const result = spawnSync(process.execPath, ["--check", file], { input: scripts.join("\\n;\\n"), encoding: "utf8" });
if (result.status !== 0) {
  process.stderr.write(result.stderr || "Frontend JavaScript syntax check failed.\\n");
  process.exit(result.status || 1);
}
console.log("Frontend smoke check passed:", ids.length, "required UI elements;", scripts.length, "inline script block(s).");
