import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Page } from "../src/pagina.ts";

test("page has selector, storage and three titles", () => {
  for (const marker of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage",
    "ara1085-lang", "Public Lighting Monitor", "Monitor de Iluminação Pública", "Monitor de Alumbrado Público"]) {
    assert.ok(Page.includes(marker), `missing ${marker}`);
  }
});

test("i18n keys equal across en/pt/es", () => {
  for (const key of ["{title:\"", "subtitle:\"", "uptime:\"", "schematic:\"", ",alerts:\"", "limits:\"", "on:\"", "off:\"", "meanlux:\"", "ok:\"", "err:\""]) {
    assert.equal(Page.split(key).length - 1, 3, `key ${key} must exist in en/pt/es`);
  }
});

test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    assert.ok(t.includes("README.pt-BR.md") && t.includes("README.es.md") && t.includes("assets/demo.gif"), f);
  }
});
