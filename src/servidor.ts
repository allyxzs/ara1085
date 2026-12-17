import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { analyze, demoLamps, type Lamp } from "./iluminacao.ts";
import { Page } from "./pagina.ts";

function json(res: ServerResponse, code: number, body: unknown): void {
  res.writeHead(code, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

export function handle(req: IncomingMessage, res: ServerResponse): void {
  const url = req.url ?? "/";
  if (req.method === "GET" && url === "/api/health") {
    json(res, 200, { ok: true, agente: "ara1085", porta: 10850 });
  } else if (req.method === "GET" && url === "/api/demo") {
    json(res, 200, analyze(demoLamps()));
  } else if (req.method === "POST" && url === "/api/analyze") {
    let raw = "";
    req.on("data", (c) => { raw += c; if (raw.length > 1_000_000) req.destroy(); });
    req.on("end", () => {
      try {
        const body = JSON.parse(raw) as { lamps: Lamp[] };
        json(res, 200, analyze(body.lamps));
      } catch (e) {
        json(res, 400, { error: e instanceof Error ? e.message : "invalid" });
      }
    });
  } else if (req.method === "GET" && (url === "/" || url === "/index.html")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(Page);
  } else {
    json(res, 404, { error: "not found" });
  }
}

export function serve(): void {
  createServer(handle).listen(10850, "127.0.0.1", () =>
    console.log("ARA 1085 Public Lighting Monitor at http://127.0.0.1:10850"));
}
