# FeatureScenes

**Herda de:** FeatureRow + MockupStage

| Campo | Valor |
|---|---|
| Props / variantes | SceneCloud · ScenePersonal · SceneControl · SceneTrust · SceneGoals · SceneConnect (500×474). Peças: Companion, AgentAvatar, AgentStatus, Bubble (agente/usuário), Composer (mic/send), TypingDots, Coin, CoinStack, RouteMap, ApprovalCard, VaultCard, GoalsCard, IdeasCard |
| Estados | — |
| A11y | aria-hidden; o FeatureRow dá o resumo sr-only (splits.srMockups). |
| Fazer | Coordenadas só em G.scenes (geometry.ts); textos só em scenes (mock-data.ts); conferir na galeria /design-system. |
| Evitar | Mascote, logos ou fotos de terceiros; inputs reais de chave ou seed. |

| Cena | Peças | Referência equivalente |
|---|---|---|
| SceneCloud | ScreenCard · Bubble ×3 · Browser + RouteMap · Coin ×5 · CoinStack · Composer | chat + mapa de assentos + pipoca |
| ScenePersonal | 2 telas · Companion · cartão de documento · TypingDots · Composer send | chat + formulário + mascote |
| SceneControl | ScreenCard · Bubble · ApprovalCard (Allow/Deny) | aprovação de compra |
| SceneTrust | VaultCard (somente leitura) | cofre de credenciais |
| SceneGoals | GoalsCard (radio/checkbox) · IdeasCard (3 ideias) | metas + ideias |
| SceneConnect | ChainGrid 6×6 | grade de apps |

Fonte: `src/landing/mockups/scenes.tsx`. Tokens: `src/styles/tokens.css`.
