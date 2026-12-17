/**
 * Geometria interna dos mockups (tamanhos de design fixos, em px de design).
 * Única exceção à regra "tokens, nunca valores" (Guidelines §0 regra 4).
 */
export const G = {
  phone: { w: 300, h: 620, bezel: 10, radius: 44, island: { w: 92, h: 26 } },
  browser: { w: 720, h: 440, bar: 40 },
  wallet: { w: 268, h: 176 },
  tokenList: { w: 268, h: 176, row: 56 },
  activity: { w: 300, h: 192, row: 60 },
  chat: { w: 268, h: 300 },
  txApproval: { w: 268, h: 360 },
  vault: { w: 300, h: 340 },
  goals: { w: 220, h: 236 },
  ideas: { w: 260, h: 300 },
  stakingGoal: { w: 240, h: 120 },
  floatingStat: { w: 168, h: 92 },
  portfolio: { w: 280, h: 200, bars: 14 },
  trending: { w: 260, h: 150 },
  report: { w: 200, h: 220 },
  chainGrid: { w: 440, h: 330, tile: 56, cols: 6, rows: 4 },
  nft: { w: 220, h: 280 },
  createVault: { w: 360, h: 220 },
  inbox: { w: 340, h: 200 },
  attestation: { w: 300, h: 160 },
  dashboard: { w: 720, h: 400, sidebar: 64 },
} as const;

/** Paleta interna das artes SVG geradas (formas abstratas) — espelha a rampa --viz-*. */
export const ART = ['#005AC0', '#4A8BDB', '#8DB6EC', '#C0D8F4'] as const;
