import { readFileSync } from "node:fs";
import { Script } from "node:vm";

const html = readFileSync("index.html", "utf8");
const requiredIds = ["url", "load", "tree", "analysis", "view", "runner", "onlineTools", "launchRuntime", "runPython", "toolMapContent"];

for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) {
    throw new Error("Missing required UI element: " + id);
  }
}

if (!html.includes('data-tab="toolmap"') || !html.includes("function repoToolInventory()")) {\n  throw new Error("Repository Tool Map and inventory logic must be present.");\n}\n\nif (!html.includes('sandbox="allow-scripts"')) {
  throw new Error("Preview iframe must retain its sandbox attribute.");
}

const inlineScripts = html.split("<script").slice(1).map(chunk => {
  const close = chunk.indexOf("</script>");
  const open = chunk.indexOf(">");
  if (close < 0 || open < 0 || open > close) return null;
  const attributes = chunk.slice(0, open).toLowerCase();
  if (attributes.includes("src=")) return null;
  return chunk.slice(open + 1, close);
}).filter(source => source && source.trim().length > 0);

if (inlineScripts.length === 0) {
  throw new Error("No inline application script found.");
}

inlineScripts.forEach((source, index) => {
  new Script(source, { filename: "index.html:inline-script-" + (index + 1) });
});

console.log("Frontend smoke check passed:", requiredIds.length, "required UI elements;", inlineScripts.length, "inline script block(s).");
