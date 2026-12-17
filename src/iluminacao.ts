// Public lighting core: uptime, nightly consumption and alerts per street.
export interface Lamp {
  id: string;
  street: string;
  status: "on" | "off" | "flicker";
  watts: number;
  hours: number; // hours lit per night
  lux: number; // measured illuminance under the pole
}

export interface StreetSummary {
  street: string;
  lamps: number;
  on: number;
  off: number;
  flicker: number;
  uptime_pct: number;
  kwh_night: number;
  mean_lux: number;
}

export interface Alert {
  id: string;
  street: string;
  kind: "dark" | "flicker" | "dim" | "overbright";
}

export interface Summary {
  lamps: Lamp[];
  streets: StreetSummary[];
  alerts: Alert[];
  total: number;
  uptime_pct: number;
  kwh_night: number;
  kwh_month: number;
  dark: number;
}

const r2 = (v: number): number => Math.round(v * 100) / 100;

export function analyze(lamps: Lamp[]): Summary {
  if (!lamps.length) throw new Error("no lamps");
  for (const l of lamps) {
    if (!["on", "off", "flicker"].includes(l.status)) throw new Error(`invalid status for ${l.id}`);
    if (l.watts <= 0 || l.hours < 0 || l.hours > 24 || l.lux < 0)
      throw new Error(`invalid watts/hours/lux for ${l.id}`);
  }
  const byStreet = new Map<string, Lamp[]>();
  for (const l of lamps) {
    const arr = byStreet.get(l.street) ?? [];
    arr.push(l);
    byStreet.set(l.street, arr);
  }
  const streets: StreetSummary[] = [...byStreet.entries()].map(([street, ls]) => {
    const on = ls.filter((l) => l.status === "on").length;
    const flicker = ls.filter((l) => l.status === "flicker").length;
    const off = ls.length - on - flicker;
    // Flickering lamps count half for uptime and consumption.
    const effective = ls.reduce(
      (s, l) => s + (l.status === "on" ? 1 : l.status === "flicker" ? 0.5 : 0), 0);
    const kwh = ls.reduce(
      (s, l) => s + (l.watts * l.hours * (l.status === "on" ? 1 : l.status === "flicker" ? 0.5 : 0)) / 1000, 0);
    const lit = ls.filter((l) => l.status !== "off");
    return {
      street, lamps: ls.length, on, off, flicker,
      uptime_pct: r2((effective / ls.length) * 100),
      kwh_night: r2(kwh),
      mean_lux: lit.length ? r2(lit.reduce((s, l) => s + l.lux, 0) / lit.length) : 0,
    };
  }).sort((a, b) => a.uptime_pct - b.uptime_pct);

  const alerts: Alert[] = [];
  for (const l of lamps) {
    if (l.status === "off") alerts.push({ id: l.id, street: l.street, kind: "dark" });
    else if (l.status === "flicker") alerts.push({ id: l.id, street: l.street, kind: "flicker" });
    else if (l.lux < 8) alerts.push({ id: l.id, street: l.street, kind: "dim" });
    else if (l.lux > 60) alerts.push({ id: l.id, street: l.street, kind: "overbright" });
  }
  const kwhNight = r2(streets.reduce((s, x) => s + x.kwh_night, 0));
  const effectiveTotal = lamps.reduce(
    (s, l) => s + (l.status === "on" ? 1 : l.status === "flicker" ? 0.5 : 0), 0);
  return {
    lamps, streets, alerts,
    total: lamps.length,
    uptime_pct: r2((effectiveTotal / lamps.length) * 100),
    kwh_night: kwhNight,
    kwh_month: r2(kwhNight * 30),
    dark: lamps.filter((l) => l.status === "off").length,
  };
}

export function demoLamps(): Lamp[] {
  const mk = (street: string, rows: Array<[string, Lamp["status"], number, number]>): Lamp[] =>
    rows.map(([id, status, watts, lux]) => ({ id, street, status, watts, hours: 11.5, lux }));
  return [
    ...mk("Av. Central", [["C-01","on",150,32],["C-02","on",150,30],["C-03","off",150,0],["C-04","on",150,34],["C-05","flicker",150,14],["C-06","on",150,31]]),
    ...mk("Rua das Flores", [["F-01","on",60,16],["F-02","on",60,15],["F-03","on",60,6],["F-04","off",60,0],["F-05","on",60,17],["F-06","on",60,16]]),
    ...mk("Marginal Rio", [["M-01","on",100,24],["M-02","on",100,68],["M-03","on",100,25],["M-04","on",100,23],["M-05","off",100,0],["M-06","on",100,26]]),
  ];
}
