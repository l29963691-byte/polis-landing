import { describe, expect, it } from 'vitest';

/** CLAUDE.md §4.8: todo componente novo tem doc em /design-system/docs no mesmo PR. */
const docs = import.meta.glob('../../src/design-system/docs/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const primitives = import.meta.glob('../../src/design-system/primitives/*.tsx', { eager: false });

const name = (p: string) => p.split('/').pop()!.replace(/\.(md|tsx)$/, '');
const docNames = new Set(Object.keys(docs).map(name));

/** Padrões da landing (inventário Muse §4.7) e mockups web3: nome do doc → arquivo-fonte. */
const LANDING = {
  TopBar: 'layout/Navbar.tsx', Logo: 'layout/Logo.tsx', HeroTitle: 'sections/Hero.tsx', MediaPanel: 'sections/Showcase.tsx',
  FeatureRow: 'sections/Splits.tsx', VideoCard: 'mockups/VideoPlayerMock.tsx', FinalCTA: 'sections/FinalCta.tsx', Footer: 'layout/Footer.tsx',
  MockupStage: 'mockups/MockupStage.tsx', ScreenCard: 'mockups/scenes.tsx', FeatureScenes: 'mockups/scenes.tsx', ChainGrid: 'mockups/collection.tsx',
} as const;

describe('docs do design system', () => {
  it.each(Object.keys(primitives).map(name))('primitive %s tem doc', (n) => expect(docNames.has(n)).toBe(true));
  it.each(Object.keys(LANDING))('padrão %s tem doc', (n) => expect(docNames.has(n)).toBe(true));

  it.each(Object.entries(docs).map(([p, md]) => [name(p), md] as const))('%s segue o formato (Herda de, tabela, Fonte)', (_n, md) => {
    expect(md).toMatch(/^# \w+/);
    expect(md).toContain('**Herda de:**');
    for (const campo of ['Props / variantes', 'Estados', 'A11y', 'Fazer', 'Evitar']) expect(md).toContain(`| ${campo} |`);
    expect(md).toMatch(/Fonte: `src\/[^`]+\.tsx`/);
    expect(md).not.toContain('MockupStage em `src/landing/mockups/`');
  });

  it('cada Fonte aponta para um arquivo que existe', () => {
    const files = new Set(Object.keys(import.meta.glob('../../src/**/*.tsx')).map((p) => p.replace('../../', '')));
    for (const md of Object.values(docs)) {
      const src = /Fonte: `([^`]+)`/.exec(md)?.[1];
      expect(src && files.has(src), src).toBe(true);
    }
  });
});
