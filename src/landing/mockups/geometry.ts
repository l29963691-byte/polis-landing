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
  vault: { w: 250, h: 320 },
  goals: { w: 220, h: 236 },
  ideas: { w: 260, h: 300 },
  stakingGoal: { w: 240, h: 120 },
  floatingStat: { w: 168, h: 92 },
  portfolio: { w: 280, h: 200, bars: 14 },
  trending: { w: 260, h: 150 },
  report: { w: 200, h: 220 },
  chainGrid: { w: 420, h: 420, tile: 52, cols: 6, rows: 6 },
  screen: { w: 230, h: 450, radius: 36 },
  scene: { w: 500, h: 474, zoom: 1.2 },
  /** Posições (x, y, w, h) de cada peça nas 6 cenas, em px de design 500×474. */
  scenes: {
    cloud: {
      screen: { x: 132, y: 12 },
      agent: { x: 96, y: 96, w: 206 },
      user: [{ x: 250, y: 154 }, { x: 262, y: 190 }],
      browser: { x: 92, y: 232, w: 210 },
      coins: [{ x: 372, y: 196, s: 18 }, { x: 394, y: 232, s: 13 }, { x: 376, y: 264, s: 22 }, { x: 402, y: 300, s: 15 }, { x: 378, y: 330, s: 19 }],
      stack: { x: 368, y: 356, w: 54, h: 66 },
      composer: { x: 104, y: 426, w: 268 },
    },
    personal: {
      back: { x: 272, y: 70, w: 190, h: 318 },
      backHead: 150,
      screen: { x: 108, y: 22, h: 420 },
      agent: { x: 80, y: 108, w: 206 },
      doc: { x: 74, y: 166, w: 222 },
      user: { x: 236, y: 342 },
      typing: { x: 124, y: 346 },
      composer: { x: 80, y: 392, w: 244 },
      backBubbleW: 112,
    },
    control: {
      screen: { x: 150, y: 12 },
      agent: { x: 164, y: 100, w: 204 },
      approval: { x: 86, y: 160, w: 236 },
    },
    trust: { card: { w: 244 } },
    goals: { list: { x: 54, y: 132, w: 176 }, ideas: { x: 212, y: 84, w: 232 } },
  },
  nft: { w: 220, h: 280 },
  createVault: { w: 360, h: 220 },
  inbox: { w: 340, h: 200 },
  attestation: { w: 300, h: 160 },
  dashboard: { w: 720, h: 400, sidebar: 64 },
} as const;

/** Paleta interna das artes SVG geradas (formas abstratas) — espelha a rampa --viz-*. */
export const ART = ['#005AC0', '#4A8BDB', '#8DB6EC', '#C0D8F4'] as const;
