import { analyze, demoLamps } from "./iluminacao.ts";

// Deterministic SVG chart: uptime per street.
export function chartSvg(): string {
  const sum = analyze(demoLamps());
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="360" viewBox="0 0 760 360">\n` +
    `<rect width="760" height="360" fill="#141105"/>\n` +
    `<text x="36" y="44" fill="#fffbe8" font-family="sans-serif" font-size="24" font-weight="bold">ARA 1085 — uptime per street (%)</text>\n`;
  sum.streets.forEach((st, i) => {
    const y = 84 + i * 78;
    s += `<text x="36" y="${y + 22}" fill="#f5e9c8" font-family="sans-serif" font-size="17">${st.street}</text>\n`;
    s += `<rect x="230" y="${y}" width="440" height="30" rx="15" fill="#ffffff" opacity="0.12"/>\n`;
    s += `<rect x="230" y="${y}" width="${(st.uptime_pct * 4.4).toFixed(1)}" height="30" rx="15" fill="#ffd23f"/>\n`;
    s += `<text x="684" y="${y + 22}" fill="#fffbe8" font-family="sans-serif" font-size="17" font-weight="bold">${st.uptime_pct.toFixed(0)}%</text>\n`;
  });
  return s + "</svg>\n";
}
