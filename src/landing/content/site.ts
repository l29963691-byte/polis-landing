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
  cta: c('Log in', 'navCta'),
  skip: c('Skip to content', 'chip'),
};

export const hero = {
  /** Título em 2 linhas: glifo após a 1ª palavra e no fim (como os stickers da referência). */
  titleParts: ['Lorem', ', ipsum dolor', 'sit amet elit sed'] as const,
  title: c('Lorem, ipsum dolor sit amet elit sed', 'heroTitle'),
  accessCaption: c('Log in or create an account', 'legal'),
  inputLabel: c('Wallet address or email', 'formLabel'),
  placeholder: c('Wallet address or email', 'placeholder'),
  cta: c('Continue', 'button'),
  legal: c('You may receive lorem notifications from us by using your wallet address.', 'legal'),
  legalLink: c('Learn more', 'splitLink'),
  success: c('Check your inbox to continue.', 'formError'),
  error: c('Enter a valid email or 0x address.', 'formError'),
  scrollHint: c('Learn more', 'chip'),
};

export const showcase = {
  title: c('Lorem ipsum around your whole life', 'sectionTitle'),
  sub: c(t('sectionSub', 22), 'sectionSub'),
  srMockup: c(`Gradient panel with the ${siteConfig.name} wordmark.`, 'legal'),
};

export const splits = {
  blocks: [61, 62, 63, 64, 65, 66].map((s) => ({
    title: c(title('splitTitle', s), 'splitTitle'),
    body: c(t('splitBody', s + 100), 'splitBody'),
  })),
  vaultLink: c(`See how ${siteConfig.name} protects you`, 'splitLink'),
  srMockups: [
    'Assistant chat with a route picker card and floating coins.',
    'Two chat screens: a document card and an abstract companion.',
    'Chat screen with a transaction approval: Allow and Deny.',
    'Read-only key vault card with masked fields.',
    'Goal list next to a card of suggested ideas.',
    'Grid of abstract network tiles fading at the edges.',
  ].map((s) => c(s, 'legal')),
};

export const video = {
  title: c(`Get the most out of your ${siteConfig.name}`, 'sectionTitle'),
  sub: c('A guided lorem tour, from a first goal to seeing it through.', 'sectionSub'),
  play: c('Play video', 'chip'),
  pause: c('Pause video', 'chip'),
};

export const learn = {
  title: c(`Learn more about ${siteConfig.name}`, 'sectionTitle'),
  sub: c(`Explore the choices behind ${siteConfig.name} and how it is built to deserve your trust.`, 'sectionSub'),
  link: c(`Read more on the ${siteConfig.name} blog`, 'splitLink'),
  rows: [112, 113, 114, 115].map((s) => ({ title: c(title('rowTitle', s), 'rowTitle'), desc: c(t('rowDesc', s + 100), 'rowDesc') })),
};

export const finalCta = {
  title: c(`Ready to try ${siteConfig.name}?`, 'sectionTitle'),
  cta: c('Log in', 'button'),
};

export const footer = {
  links: ['Privacy Policy', 'Cookie Policy', 'Terms'].map((s) => ({ label: c(s, 'footerLink'), href: '#top' })),
  copyright: c(`© ${siteConfig.name} 2026`, 'footerLink'),
  from: c('from', 'footerLink'),
};

/** Usado pelo teste de limites: todas as cópias da página. */
export const ALL_CONTENT = { nav, hero, showcase, splits, video, learn, finalCta, footer };
