import http from "node:http";

const PORT = Number(process.env.PORT || 8080);
const API_TOKEN = process.env.REPOPILOT_API_TOKEN || "";
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "";
const MAX_BODY = 16 * 1024;

function send(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer"
  });
  res.end(body);
}

function allowedOrigin(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true;
  if (!ALLOWED_ORIGIN || origin !== ALLOWED_ORIGIN) return false;
  res.setHeader("access-control-allow-origin", ALLOWED_ORIGIN);
  res.setHeader("vary", "Origin");
  res.setHeader("access-control-allow-headers", "authorization,content-type");
  res.setHeader("access-control-allow-methods", "GET,POST,OPTIONS");
  return true;
}

function authorized(req) {
  if (!API_TOKEN) return false;
  const value = req.headers.authorization || "";
  return value === `Bearer ${API_TOKEN}`;
}

async function readJson(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (Buffer.byteLength(raw) > MAX_BODY) throw new Error("Request body too large");
  }
  return raw ? JSON.parse(raw) : {};
}

const server = http.createServer(async (req, res) => {
  if (!allowedOrigin(req, res)) return send(res, 403, { error: "Origin not allowed" });
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url || "/", "http://localhost");
  if (req.method === "GET" && url.pathname === "/health") {
    return send(res, 200, {
      status: "ok",
      service: "re popilot-ai-api",
      execution: "disabled",
      message: "Execution remains disabled until an independently isolated worker is configured and security-tested."
    });
  }

  if (url.pathname.startsWith("/api/")) {
    if (!authorized(req)) return send(res, 401, { error: "Valid bearer token required" });
    if (req.method === "POST" && url.pathname === "/api/v1/jobs") {
      try {
        await readJson(req);
        return send(res, 503, {
          error: "Secure execution worker is not configured",
          code: "EXECUTION_NOT_CONFIGURED",
          message: "No repository code was executed. Configure and verify the isolated worker before enabling jobs."
        });
      } catch (error) {
        return send(res, 400, { error: error.message === "Request body too large" ? error.message : "Invalid JSON body" });
      }
    }
    return send(res, 404, { error: "API route not found" });
  }

  return send(res, 404, { error: "Not found" });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`RepoPilot API listening on port ${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
