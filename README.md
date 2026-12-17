# POLIS Engine

Transforma uma pauta legislativa em inteligência sistêmica, em 6 fases.
Esta é a **entrega 1**: setup, design system (família Muse), componentes e landing page em lorem ipsum.

```mermaid
flowchart LR
  T[tokens.css<br/>família Muse] --> P[primitives<br/>23 componentes]
  P --> M[mockups<br/>React + SVG]
  P --> S[sections<br/>S01–S14]
  M --> S
  C[content/site.ts<br/>lorem + LIMITS] --> S
  S --> L["/ landing"]
  P --> D["/design-system"]
  Y[polis.workflow.yaml<br/>6 fases · 48 tarefas · 12 entregáveis] -. entrega 2 .-> W["/app workspace"]
```

## Início rápido

```bash
pnpm install
```

```bash
pnpm dev
```

Abra `http://localhost:5173/` (landing) e `http://localhost:5173/design-system` (catálogo de tokens e componentes).

## Comandos

| Comando | Faz |
|---|---|
| `pnpm dev` | Servidor de desenvolvimento (Vite) |
| `pnpm build` | Typecheck + build de produção em `dist/` |
| `pnpm lint` | ESLint + `check-tokens` (bloqueia hex/rgb fora dos tokens e imagens raster) |
| `pnpm typecheck` | TypeScript strict (`noUncheckedIndexedAccess`) |
| `pnpm test` | Vitest: limites de copy, lorem, format, primitives |
| `pnpm e2e` | Playwright: sem scroll horizontal em 320/375/768/1024/1440 + screenshots em `screenshots/` |
| `pnpm a11y` | Playwright + axe, teclado, modal, formulários |

## Stack

React 19 · Vite 8 · TypeScript 6 · Tailwind CSS v4 (mapeado para CSS variables) · motion · lucide-react ·
XState v5 · js-yaml + zod · d3 · Zustand (instalados para a entrega 2) · Vitest · Playwright · axe.

## Estrutura

```
src/
  styles/          tokens.css (única fonte de valores) · globals.css (@theme)
  design-system/   tokens.ts · primitives/ · docs/<Componente>.md
  landing/         content/ (site.ts, limits.ts, lorem.ts, mock-data.ts) · mockups/ · sections/ · layout/
  pages/           DesignSystemPage.tsx
  lib/             cn · format · use-fit-scale · use-media
  workflow/        polis.workflow.yaml
tests/unit · tests/e2e · docs/specs · scripts/check-tokens.mjs
```

## Regras

- **Design system = família Muse.** Detalhes em [`CLAUDE.md`](CLAUDE.md) §4.
- **Tokens, nunca valores.** Hex/rgb só em `src/styles/tokens.css`, `src/design-system/tokens.ts` e `src/landing/mockups/geometry.ts`.
- **Toda copy em `src/landing/content/site.ts`.** O teste de limites falha se um texto exceder o máximo.
- **Zero rede em runtime, zero raster.** Mockups, ícones e avatares são React + SVG.

## Deploy (Cloudflare Workers)

Worker `polis-landing` (só assets estáticos, `wrangler.jsonc`). Workers Builds roda a cada push:
build `pnpm run build` · deploy `npx wrangler deploy`.

## Roadmap

| Entrega | Conteúdo | Estado |
|---|---|---|
| 1 | Setup · tokens · primitives · mockups · landing (lorem) | concluída |
| 2 | `schema.ts` (zod) · `machine.ts` (XState) · `derive.ts` · Workspace POLIS (RegionGrid, PipelineStepper, DocumentPanel, Deliverables) | próxima |
| 3 | Viz das fases (Iceberg, CLD, StockFlow, Scenarios…) · Tweaks · mobile | planejada |

Especificações originais: [`docs/specs/`](docs/specs).
