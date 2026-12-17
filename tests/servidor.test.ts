import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { handle } from "../src/servidor.ts";

async function withServer(fn: (base: string) => Promise<void>): Promise<void> {
  const server = createServer(handle);
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  try { await fn(`http://127.0.0.1:${port}`); } finally { server.close(); }
}

test("health, demo, analyze and page", async () => {
  await withServer(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json() as any;
    assert.deepEqual(health, { ok: true, agente: "ara1085", porta: 10850 });
    const demo = await (await fetch(`${base}/api/demo`)).json() as any;
    assert.equal(demo.total, 18);
    const res = await fetch(`${base}/api/analyze`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lamps: [{ id: "A", street: "S", status: "off", watts: 60, hours: 11, lux: 0 }] }),
    });
    assert.equal(res.status, 200);
    assert.equal(((await res.json()) as any).dark, 1);
    const page = await (await fetch(`${base}/`)).text();
    assert.match(page, /Public Lighting Monitor/);
  });
});
