/**
 * TODA a copy da landing. CONTENT_MODE = 'lorem': copy provisória.
 * Trocar por copy real = editar só este arquivo (os limites continuam validando).
 */
import { LIMITS, type LimitKey } from './limits';
import { fit, lorem, type LoremMode } from './lorem';

export const CONTENT_MODE = 'lorem' as const;

export const siteConfig = { name: 'POLIS', domain: 'app.polis.xyz', email: 'hello@polis.xyz' } as const;

/** Texto lorem tipado por limite (usa 90% do máximo). */
const t = (key: LimitKey, seed: number, mode: LoremMode = 'sentence') => lorem(fit(LIMITS[key].max), { seed, mode });
const title = (key: LimitKey, seed: number) => t(key, seed, 'title');

/** Texto com chave de limite associada — o teste de limites percorre todos. */
export interface Copy { text: string; limit: LimitKey }
const c = (text: string, limit: LimitKey): Copy => ({ text, limit });

export const nav = {
  links: [
    { label: c('Why us', 'navLink'), href: '#problem' },
    { label: c("Who it's for", 'navLink'), href: '#audience' },
    { label: c('Features', 'navLink'), href: '#features' },
    { label: c('Reserve', 'navLink'), href: '#reserve' },
  ],
  cta: c('Log in', 'navCta'),
  menuLabel: c('Open menu', 'navLink'),
  closeLabel: c('Close menu', 'navLink'),
  skip: c('Skip to content', 'chip'),
};

export const hero = {
  badge: c(title('heroBadge', 3), 'heroBadge'),
  /** Título dividido em 3 partes: glifo após a 2ª palavra e no fim. */
  titleParts: ['Lorem ipsum', 'dolor sit amet', 'consectetur'] as const,
  title: c('Lorem ipsum dolor sit amet consectetur', 'heroTitle'),
  sub: c(t('heroSub', 11), 'heroSub'),
  accessCaption: c('Log in or create an account', 'legal'),
  inputLabel: c('Wallet address or email', 'formLabel'),
  placeholder: c('Wallet address or email', 'placeholder'),
  cta: c('Continue', 'button'),
  connect: c('or connect a wallet', 'splitLink'),
  legal: c(t('legal', 17), 'legal'),
  social: c('5,000+ lorem ipsum already signed up', 'legal'),
  success: c('Check your inbox to continue.', 'formError'),
  error: c('Enter a valid email or 0x address.', 'formError'),
  scrollHint: c('Learn more', 'chip'),
};

export const showcase = {
  title: c(title('sectionTitle', 21), 'sectionTitle'),
  sub: c(t('sectionSub', 22), 'sectionSub'),
  srMockup: c('Dashboard preview with balance, chart and activity.', 'legal'),
};

export const problem = {
  title: c(title('sectionTitle', 31), 'sectionTitle'),
  sub: c(t('sectionSub', 32), 'sectionSub'),
  cards: [33, 34, 35].map((s) => ({ title: c(title('cardTitle', s), 'cardTitle'), body: c(t('cardBody', s + 100), 'cardBody') })),
};

export const audience = {
  title: c(title('sectionTitle', 41).split(' ').slice(0, 4).join(' '), 'sectionTitle'),
  rows: [
    ['Lorem traders', 'Ipsum builders', 'Dolor DAOs', 'Sit founders', 'Amet analysts', 'Elit collectors', 'Sed creators', 'Tempor funds', 'Magna teams', 'Veniam devs', 'Nostrud guilds', 'Aliquip labs'],
    ['Duis stakers', 'Irure miners', 'Velit treasuries', 'Esse validators', 'Fugiat curators', 'Nulla studios', 'Culpa artists', 'Officia ops', 'Mollit networks', 'Anim protocols', 'Laborum funds', 'Pretium clubs'],
  ].map((row) => row.map((s) => c(s, 'marqueeChip'))),
};

export const features = {
  chip: c('Features', 'chip'),
  title: c(title('sectionTitle', 51), 'sectionTitle'),
  sub: c(t('sectionSub', 52), 'sectionSub'),
  cards: [53, 54, 55, 56, 57].map((s) => ({ title: c(title('bentoTitle', s), 'bentoTitle'), body: c(t('bentoBody', s + 100), 'bentoBody') })),
};

export const splits = {
  blocks: [61, 62, 63, 64, 65, 66].map((s) => ({
    title: c(title('splitTitle', s), 'splitTitle'),
    body: c(t('splitBody', s + 100), 'splitBody'),
  })),
  vaultLink: c('See how vaults work', 'splitLink'),
  srMockups: [
    'Phone with an assistant chat and a browser snippet.',
    'Phone with an asset card and an abstract companion.',
    'Phone showing a transaction approval with Allow and Deny.',
    'Read-only key vault card with masked fields.',
    'Goal list next to a card of suggested ideas.',
    'Grid of abstract network tiles fading at the edges.',
  ].map((s) => c(s, 'legal')),
};

export const benefits = {
  chip: c('Key benefits', 'chip'),
  title: c(title('sectionTitle', 71), 'sectionTitle'),
  sub: c(t('sectionSub', 72), 'sectionSub'),
  cards: [73, 74, 75, 76].map((s) => ({ title: c(title('bentoTitle', s), 'bentoTitle'), body: c(t('bentoBody', s + 100), 'bentoBody') })),
  todoTitle: c('To do', 'goalLabel'),
};

export const persona = {
  title: c(title('sectionTitle', 81), 'sectionTitle'),
  sub: c(t('sectionSub', 82), 'sectionSub'),
  tabs: [
    { id: 'personal', label: c('Personal', 'chip') },
    { id: 'business', label: c('Business', 'chip') },
  ] as const,
  cards: {
    personal: [83, 84, 85, 86].map((s) => ({ title: c(title('bentoTitle', s), 'bentoTitle'), body: c(t('bentoBody', s + 100), 'bentoBody') })),
    business: [87, 88, 89, 90].map((s) => ({ title: c(title('bentoTitle', s), 'bentoTitle'), body: c(t('bentoBody', s + 100), 'bentoBody') })),
  },
};

export const video = {
  title: c(title('sectionTitle', 91), 'sectionTitle'),
  sub: c(t('sectionSub', 92), 'sectionSub'),
  caption: c(t('videoCaption', 93), 'videoCaption'),
  play: c('Play video', 'chip'),
  pause: c('Pause video', 'chip'),
};

export const reserve = {
  title: c(title('sectionTitle', 101), 'sectionTitle'),
  faq: [102, 103, 104, 105, 106, 107].map((s) => ({ q: c(`${title('faqQ', s)}?`, 'faqQ'), a: c(t('faqA', s + 100, 'paragraph'), 'faqA') })),
  form: {
    title: c('Reserve your handle for $10', 'formTitle'),
    sub: c(t('legal', 108), 'legal'),
    first: c('First name', 'formLabel'),
    last: c('Last name', 'formLabel'),
    email: c('Email', 'formLabel'),
    handle: c('Handle', 'formLabel'),
    handleHint: c('3–16 chars: a–z, 0–9 or _', 'formError'),
    plan: c('Plan', 'formLabel'),
    plans: [c('Personal', 'chip'), c('Business', 'chip')],
    submit: c('Continue to checkout', 'button'),
    required: c('This field is required.', 'formError'),
    invalidEmail: c('Enter a valid email address.', 'formError'),
    invalidHandle: c('Use 3–16 chars: a–z, 0–9 or _.', 'formError'),
    banner: c('Please fix the highlighted fields.', 'formError'),
    successTitle: c(title('formTitle', 109), 'formTitle'),
    successBody: c(t('legal', 110), 'legal'),
    back: c('Back', 'button'),
  },
};

export const learn = {
  title: c(`Learn more about ${siteConfig.name}`, 'sectionTitle'),
  sub: c(t('sectionSub', 111), 'sectionSub'),
  rows: [112, 113, 114].map((s) => ({ title: c(title('rowTitle', s), 'rowTitle'), desc: c(t('rowDesc', s + 100), 'rowDesc') })),
};

export const finalCta = {
  title: c(title('sectionTitle', 121), 'sectionTitle'),
  sub: c(t('sectionSub', 122), 'sectionSub'),
  inputLabel: c('Email', 'formLabel'),
  placeholder: c('you@example.com', 'placeholder'),
  cta: c('Reserve my spot', 'button'),
  success: c("You're on the list.", 'formError'),
  error: c('Enter a valid email address.', 'formError'),
};

export const walletModal = {
  title: c('Connect a wallet', 'formTitle'),
  options: ['Lorem Wallet', 'Ipsum Mobile', 'Dolor Hardware', 'Browser extension'].map((s) => c(s, 'rowTitle')),
  legal: c(t('legal', 131), 'legal'),
  close: c('Close', 'button'),
};

export const footer = {
  tagline: c('From the team behind Lorem Studio', 'footerTagline'),
  columns: [
    { title: c('Sitemap', 'footerLink'), links: ['Why us', "Who it's for", 'Features', 'Reserve'].map((s, i) => ({ label: c(s, 'footerLink'), href: nav.links[i]?.href ?? '#' })) },
    { title: c('Legal', 'footerLink'), links: ['Privacy Policy', 'Cookie Policy', 'Terms'].map((s) => ({ label: c(s, 'footerLink'), href: '#' })) },
    { title: c('Contact', 'footerLink'), links: [{ label: c(siteConfig.email, 'footerLink'), href: `mailto:${siteConfig.email}` }] },
  ],
  copyright: c(`© 2026 ${siteConfig.name}`, 'footerLink'),
  from: c(`from ∞ ${siteConfig.name}`, 'footerLink'),
};

/** Usado pelo teste de limites: todas as cópias da página. */
export const ALL_CONTENT = { nav, hero, showcase, problem, audience, features, splits, benefits, persona, video, reserve, learn, finalCta, walletModal, footer };
