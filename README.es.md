<p align="center"><img src="assets/demo.gif" alt="ARA 1085 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1085 logo" width="120"></p>

# ARA 1085 — Monitor de Alumbrado Público

**Qué postes están encendidos, parpadeando o apagados — disponibilidad, consumo nocturno y alertas para la cuadrilla.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1085/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1085 vigila el alumbrado público a partir de lecturas que aportas: por calle calcula disponibilidad (parpadeando cuenta la mitad), consumo por noche y por mes y lux medio, y levanta alertas de postes apagados, parpadeando, tenues o con brillo excesivo.

- Calle esquemática como héroe: postes encendidos, parpadeando o apagados a lo largo de cada vía
- Lista de alertas lista para la cuadrilla de mantenimiento
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1085](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

Sin dependencias externas. Node 22+ con type stripping, solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1085 demo
./bin/ara1085 analyze exemplo/postes.json
./bin/ara1085 grafico assets/grafico.svg
./bin/ara1085 serve   # http://127.0.0.1:10850
make check
```

## Demo determinista

```text
ARA 1085 — Public Lighting Monitor (demo, 2026-12-17)
- Av. Central      uptime 75.0%  on 4/6  flicker 1  off 1  7.76 kWh/night  mean 28.2 lux
- Rua das Flores   uptime 83.3%  on 5/6  flicker 0  off 1  3.45 kWh/night  mean 14.0 lux
- Marginal Rio     uptime 83.3%  on 5/6  flicker 0  off 1  5.75 kWh/night  mean 33.2 lux
alerts: C-03:dark, C-05:flicker, F-03:dim, F-04:dark, M-02:overbright, M-05:dark
18 lamps · uptime 80.6% · 16.96 kWh/night · 508.8 kWh/month · 3 dark
```

## Ejemplo de entrada

Consulta [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1085","porta":10850}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | `{"lamps":[...]}` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Organizador local de lecturas que aportas; las bandas de lux son ilustrativas. **No** sustituye a la empresa eléctrica ni al departamento municipal de alumbrado, las normas oficiales ni la inspección de campo.

## Licencia

MIT © 2026 allyxzs. Consulta [LICENSE](LICENSE).
