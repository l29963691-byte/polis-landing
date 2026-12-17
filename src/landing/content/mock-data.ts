/** Dados fictícios e determinísticos dos mockups (sem Math.random/Date.now). Cobre edge cases §6.2. */

export type TxStatus = 'Confirmed' | 'Pending' | 'Failed';

export const wallet = {
  address: '0x12ab34cd56ef7890a1b2c3d4e5f60718293a9f3c',
  network: 'Ethereum',
  balanceLabel: 'Available balance',
  balance: 52900,
  actions: ['Receive', 'Send', 'Swap'] as const,
};

export const tokens = [
  { symbol: 'ETH', name: 'Ether', balance: 12.4821, usd: 41230.55, delta: 2.4 },
  { symbol: 'LOREM', name: 'Lorem Ipsum Liquidity Token', balance: 0, usd: 0, delta: -3.4 },
  { symbol: 'DOLOR', name: 'Dolor Governance', balance: 1_200_000, usd: 1_234_567_890, delta: 200 },
];

export const activity: { label: string; date: string; amount: number; status: TxStatus }[] = [
  { label: 'Received from 0x9f3c…12ab', date: '24 Jun 2026', amount: 1250, status: 'Confirmed' },
  { label: 'Swap ETH → DOLOR', date: '23 Jun 2026', amount: -480.2, status: 'Pending' },
  { label: 'Stake to validator pool', date: '21 Jun 2026', amount: -2650, status: 'Failed' },
];

export const chat = [
  { from: 'user' as const, text: 'Move half of my idle ETH into the staking goal, please.' },
  { from: 'assistant' as const, text: 'Sure. I found 0.5 ETH idle. Fee is about $1.20. Want me to prepare it?' },
];
export const chatAction = 'Swap 0.5 ETH';

export const txApproval = {
  title: 'Review transaction',
  to: '0x7a1b9c2d3e4f5061728394a5b6c7d8e9f0a1b2c3',
  network: 'Ethereum',
  fee: '$1.20',
  send: '0.5 ETH',
  receive: '1,640 DOLOR',
  allow: 'Allow',
  deny: 'Deny',
};

export const vault = { title: 'Secure key vault', fields: ['vault.lorem.xyz', 'you@lorem.xyz', 'Access key'], enter: 'Enter', cancel: 'Cancel' };

export const goals = [
  { label: 'Staking goal', active: true, done: false },
  { label: 'Emergency fund', active: false, done: true },
  { label: 'Monthly DCA plan', active: false, done: false },
  { label: 'Gas budget', active: false, done: false },
];

export const ideas = [
  { title: 'Auto-compound rewards', desc: 'Reinvest staking rewards every week to grow the goal faster.' },
  { title: 'Lower fee window', desc: 'Network fees are lower on weekends. Schedule large moves then.' },
  { title: 'Split the position', desc: 'Keep 20% liquid for gas and quick swaps during the month.' },
];

export const stakingGoal = { label: 'Staking goal', current: 2650, target: 10000 };

export const floatingStats = [
  { label: 'Staked', value: '$2,650', caption: 'staked of $10,000' },
  { label: 'Total earning', value: '$1,284', caption: 'last 30 days' },
  { label: 'APY', value: '4.8%', caption: 'average yield' },
];

/** 14 barras, valores relativos (normalizados no componente). */
export const portfolioBars = [32, 45, 38, 52, 49, 61, 58, 66, 63, 72, 70, 81, 78, 92];
export const portfolioTotal = 52900;

export const trending = {
  title: 'Trending tokens',
  symbol: 'DOLOR',
  price: 0.0293,
  delta: 12.6,
  points: [4, 6, 5, 8, 7, 9, 8, 12, 11, 14, 13, 17],
};

export const report = { title: 'REPORT', total: '$12,480.00' };

/** 24 tiles de rede (glifos abstratos). */
export const chains = Array.from({ length: 36 }, (_, i) => `chain-${i + 1}`);

export const assets = {
  personal: { name: 'Lorem Genesis No.42', price: '0.42 ETH', collection: 'Ipsum Club' },
  business: { name: 'Treasury Pass No.7', price: '1.80 ETH', collection: 'Dolor DAO' },
};

export const createVault = {
  personal: { network: 'Ethereum', asset: 'ETH', unlock: '24 Jun 2027', cta: 'Create vault' },
  business: { network: 'Ethereum', asset: 'USDC', unlock: '01 Jan 2028', cta: 'Create vault' },
};

export const inbox = {
  tabs: ['Active', 'Completed', 'Archive'] as const,
  count: 3,
  rows: [
    { who: 'LM', title: 'Lorem multisig', preview: 'Two of three signers approved the new payout schedule.' },
    { who: 'ID', title: 'Ipsum DAO', preview: 'Proposal 14 is open for voting until Friday.' },
  ],
};

export const attestation = {
  score: '5.0',
  text: 'Fast, clear approvals. I always know what I am signing before I sign it.',
  handle: '@lorem.eth',
  count: '123 attestations',
};

export const walletOptions = ['Lorem Wallet', 'Ipsum Mobile', 'Dolor Hardware', 'Browser extension'];

export const video = { duration: '2:14', current: '0:00' };

export const avatars = ['LM', 'IP', 'DS', 'AC', 'EL', 'SD', 'TM', 'MV'];

/* ---------- Cenas dos FeatureRows (web3, lorem curto) ---------- */
export const scenes = {
  cloud: {
    status: 'Routing swap…',
    agent: 'Gas just dropped on the L2 you track: 0.4 gwei. Bridge now?',
    user: ['Yes, bridge 0.5', 'Then stake it'],
    browser: { title: 'Browser', sub: 'Selecting route…', legend: ['Pools', 'Best route'], cta: 'Open browser' },
  },
  personal: {
    status: 'Done',
    agent: 'Filled out the airdrop claim from your inbox. It was due today.',
    doc: { site: 'claim.lorem.xyz', title: 'Airdrop claim · Season 3', rows: ['Wallet', 'Amount'], file: 'Signed claim', fileType: 'PDF' },
    user: 'Omg, forgot!',
    composer: 'Send it',
    back: { agent: 'The vault you liked is back above 5%.', user: ['Nice!', 'Deposit 200?'] },
  },
  control: {
    status: 'Placing swap…',
    agent: 'Found a better route for your swap. Fee is $1.20.',
    approval: {
      title: 'Agent wants to swap on dex.lorem.xyz',
      pair: 'ETH → DOLOR',
      quote: '1,640 DOLOR',
      wallet: 'Wallet 0x7a1b…b2c3',
      totalLabel: 'Estimated total',
      total: '0.5 ETH',
      allow: 'Allow',
      deny: 'Deny',
    },
  },
  trust: { title: 'Secure key vault', site: 'vault.lorem.xyz', email: 'you@lorem.xyz', enter: 'Enter', cancel: 'Cancel' },
  goals: {
    title: 'Goals',
    items: [
      { label: 'All goals', state: 'active' },
      { label: 'Monthly DCA plan', state: 'open' },
      { label: 'Gas budget', state: 'open' },
      { label: 'Learn to stake', state: 'open' },
      { label: 'Season 2 airdrop', state: 'done' },
    ] as const,
    ideasTitle: 'Ideas',
    ideas: [
      { title: 'I can rebalance your staking goal', desc: 'Move rewards to the best pool each week, within your limits.' },
      { title: 'I can schedule swaps for low fees', desc: 'Fees drop on weekends. I wait for the window and ask before I send.' },
      { title: 'I can claim rewards when they unlock', desc: 'I watch your positions and claim the moment rewards are free to move.' },
    ],
  },
};
