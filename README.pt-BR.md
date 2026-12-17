<p align="center"><img src="assets/demo.gif" alt="ARA 1085 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1085 logo" width="120"></p>

# ARA 1085 — Monitor de Iluminação Pública

**Quais postes estão acesos, piscando ou apagados — disponibilidade, consumo noturno e alertas para a equipe.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1085/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1085 acompanha a iluminação pública a partir de leituras que você fornece: por rua, calcula disponibilidade (piscando conta metade), consumo por noite e por mês e lux médio, e levanta alertas de postes apagados, piscando, fracos ou com brilho excessivo.

- Rua esquemática como herói: postes acesos, piscando ou apagados ao longo de cada via
- Lista de alertas pronta para a equipe de manutenção
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline, gráfico SVG do próprio código

## Interface

![ARA 1085](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Node 22+ com type stripping, só biblioteca padrão. (TypeScript)

```bash
./bin/ara1085 demo
./bin/ara1085 analyze exemplo/postes.json
./bin/ara1085 grafico assets/grafico.svg
./bin/ara1085 serve   # http://127.0.0.1:10850
make check
```

## Demo determinística

```text
ARA 1085 — Public Lighting Monitor (demo, 2026-12-17)
- Av. Central      uptime 75.0%  on 4/6  flicker 1  off 1  7.76 kWh/night  mean 28.2 lux
- Rua das Flores   uptime 83.3%  on 5/6  flicker 0  off 1  3.45 kWh/night  mean 14.0 lux
- Marginal Rio     uptime 83.3%  on 5/6  flicker 0  off 1  5.75 kWh/night  mean 33.2 lux
alerts: C-03:dark, C-05:flicker, F-03:dim, F-04:dark, M-02:overbright, M-05:dark
18 lamps · uptime 80.6% · 16.96 kWh/night · 508.8 kWh/month · 3 dark
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1085","porta":10850}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | `{"lamps":[...]}` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Organizador local de leituras que você fornece; as faixas de lux são ilustrativas. **Não** substitui a concessionária nem o departamento municipal de iluminação, normas oficiais ou inspeção de campo.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
