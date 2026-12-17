import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoLamps } from "../src/iluminacao.ts";
import { chartSvg } from "../src/grafico.ts";

test("demo summary", () => {
  const s = analyze(demoLamps());
  assert.equal(s.total, 18);
  assert.equal(s.dark, 3);
  assert.equal(s.streets.length, 3);
  assert.ok(s.uptime_pct > 75 && s.uptime_pct < 90);
  assert.ok(s.kwh_month > s.kwh_night * 29);
});

test("alerts cover dark, flicker, dim and overbright", () => {
  const kinds = new Set(analyze(demoLamps()).alerts.map((a) => a.kind));
  assert.deepEqual([...kinds].sort(), ["dark", "dim", "flicker", "overbright"]);
});

test("consumption math", () => {
  const s = analyze([{ id: "A", street: "S", status: "on", watts: 100, hours: 10, lux: 20 }]);
  assert.equal(s.kwh_night, 1);
  assert.equal(s.uptime_pct, 100);
  const off = analyze([{ id: "A", street: "S", status: "off", watts: 100, hours: 10, lux: 0 }]);
  assert.equal(off.kwh_night, 0);
});

test("validation", () => {
  assert.throws(() => analyze([]));
  assert.throws(() => analyze([{ id: "A", street: "S", status: "on", watts: 0, hours: 10, lux: 20 }]));
});

test("chart deterministic", () => {
  assert.equal(chartSvg(), chartSvg());
  assert.match(chartSvg(), /uptime per street/);
});
