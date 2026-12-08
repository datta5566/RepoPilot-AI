import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const html = readFileSync("index.html", "utf8");
const requiredIds = ["url", "load", "tree", "analysis", "view", "runner", "onlineTools", "launchRuntime", "runPython"];

for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) {
    throw new Error("Missing required UI element: " + id);
  }
}

if (!html.includes('sandbox="allow-scripts"')) {
  throw new Error("Preview iframe must retain its sandbox attribute.");
}

const inlineScripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim().length > 0);

if (inlineScripts.length === 0) {
  throw new Error("No inline application script found.");
}

inlineScripts.forEach((source, index) => {
  new Script(source, { filename: "index.html:inline-script-" + (index + 1) });
});

console.log("Frontend smoke check passed:", requiredIds.length, "required UI elements;", inlineScripts.length, "inline script block(s).");
