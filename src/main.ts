import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demoLamps, type Lamp, type Summary } from "./iluminacao.ts";
import { chartSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";

function show(sum: Summary, lang: string): void {
  const title = lang === "pt"
    ? "ARA 1085 — Monitor de Iluminação Pública (demo, 2026-12-17)"
    : lang === "es"
      ? "ARA 1085 — Monitor de Alumbrado Público (demo, 2026-12-17)"
      : "ARA 1085 — Public Lighting Monitor (demo, 2026-12-17)";
  console.log(title);
  for (const st of sum.streets) {
    console.log(`- ${st.street.padEnd(16)} uptime ${st.uptime_pct.toFixed(1)}%  on ${st.on}/${st.lamps}  flicker ${st.flicker}  off ${st.off}  ${st.kwh_night.toFixed(2)} kWh/night  mean ${st.mean_lux.toFixed(1)} lux`);
  }
  console.log(`alerts: ${sum.alerts.map((a) => `${a.id}:${a.kind}`).join(", ") || "none"}`);
  console.log(`${sum.total} lamps · uptime ${sum.uptime_pct.toFixed(1)}% · ${sum.kwh_night.toFixed(2)} kWh/night · ${sum.kwh_month.toFixed(1)} kWh/month · ${sum.dark} dark`);
}

const args = process.argv.slice(2);
const li = args.indexOf("--lang");
const lang = li >= 0 ? (args[li + 1] ?? "en") : "en";
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") {
  console.log("ara1085 1.0.0");
} else if (cmd === "demo") {
  show(analyze(demoLamps()), lang);
} else if (cmd === "analyze" || cmd === "analisar") {
  const path = args[1];
  if (!path) { console.error("usage: ara1085 analyze exemplo/postes.json"); process.exit(2); }
  const body = JSON.parse(readFileSync(path, "utf-8")) as { lamps: Lamp[] };
  show(analyze(body.lamps), lang);
} else if (cmd === "grafico") {
  const out = args[1] ?? "assets/grafico.svg";
  writeFileSync(out, chartSvg());
  console.log("wrote", out);
} else if (cmd === "serve") {
  serve();
} else {
  console.error("commands: demo | analyze <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
  process.exit(2);
}
