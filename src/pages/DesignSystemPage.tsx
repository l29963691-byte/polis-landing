import { useState, type ReactNode } from 'react';
import { Star } from 'lucide-react';
import {
  Accordion, AvatarStack, Button, Card, Chip, Container, Heading, IconTile, InlineGlyph, Input, ListRow, ScrollHint,
  SegmentedControl, Skeleton, StatusPill, Text, type StatusState,
} from '@/design-system/primitives';

import { FEATURE_SCENES, FEATURE_SCENE_NAMES, G, MockupStage, VideoPlayerMock } from '@/landing/mockups';
import { Iceberg } from '@/viz/Iceberg';
import { VIZ, type VizSpec } from '@/viz/data';

const ICEBERG_SPEC = VIZ['p01.iceberg'] as Extract<VizSpec, { kind: 'iceberg' }>;


const docs = import.meta.glob('../design-system/docs/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const COLORS = [
  ['--color-bg', 'observado'], ['--color-text', 'observado'], ['--color-action', 'observado'], ['--color-text-muted', 'observado'],
  ['--color-field', 'observado'], ['--color-bg-dark', 'observado'], ['--color-action-soft', 'derivado'], ['--color-action-hover', 'derivado'],
  ['--color-border', 'derivado'], ['--viz-1', 'viz'], ['--viz-2', 'viz'], ['--viz-3', 'viz'], ['--viz-4', 'viz'], ['--viz-ink', 'viz'], ['--viz-gray', 'viz'],
] as const;

const STATES: StatusState[] = ['pendente', 'pronta', 'executando', 'concluida', 'bloqueada', 'erro'];

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <Heading level={2} size="h3" className="mb-6">{title}</Heading>
      {children}
    </section>
  );
}

/** Página interna /design-system: tokens, primitives com estados e docs (CLAUDE.md §11 passo 1). */
export default function DesignSystemPage() {
  const [tab, setTab] = useState<'a' | 'b' | 'c'>('a');
  const [dark, setDark] = useState(false);
  return (
    <div data-theme={dark ? 'dark' : undefined} className="min-h-dvh bg-bg text-text">
      <Container className="py-12">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Heading level={1} size="h1">Design System · família Muse</Heading>
            <p className="mt-2 text-muted">Tokens, primitives e estados. Fonte: src/styles/tokens.css.</p>
          </div>
          <Button variant="secondary" onClick={() => setDark((d) => !d)}>{dark ? 'Tema claro' : 'Tema dark'}</Button>
        </header>

        <Block title="Cores">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map(([v, lvl]) => (
              <li key={v} className="overflow-hidden rounded-panel border border-line">
                <span className="block h-16" style={{ background: `var(${v})` }} />
                <span className="block p-2 text-label"><code>{v}</code><br /><span className="text-muted">{lvl}</span></span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Tipografia">
          <p className="text-display">Display 62.445</p>
          <p className="text-h3">H3 40 · peso 500</p>
          <p className="text-title">Title-md 20/28</p>
          <p className="text-body">Body 16 — lorem ipsum dolor sit amet.</p>
          <p className="text-cta font-[var(--weight-title)]">CTA 14 / 500</p>
          <p className="text-label text-muted">Label 12/16 muted</p>
        </Block>

        <Block title="Button">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="outline">Outline</Button>
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
          </div>
        </Block>

        <Block title="StatusPill (CLAUDE.md §4.3)">
          <div className="flex flex-wrap gap-2">{STATES.map((s) => <StatusPill key={s} state={s} label={s} />)}</div>
        </Block>

        <Block title="Field / Input">
          <div className="grid max-w-xl gap-4">
            <Input label="Default" placeholder="Placeholder" />
            <Input label="Com hint" hint="Texto auxiliar curto." />
            <Input label="Com erro" error="Mensagem de erro com ícone." defaultValue="valor" />
            <Input label="Desabilitado" disabled placeholder="Indisponível" />
          </div>
        </Block>

        <Block title="Chip · IconTile · Avatar · Glyph · ScrollHint · Skeleton">
          <div className="flex flex-wrap items-center gap-4">
            <Chip>Neutral</Chip><Chip tone="action">Action</Chip><Chip tone="field">Field</Chip>
            <IconTile icon={Star} /><IconTile icon={Star} size={56} tint="viz4" />
            <AvatarStack items={['LM', 'IP', 'DS', 'AC', 'EL', 'SD']} />
            <span className="text-h3">Aa<InlineGlyph glyph="orb" /><InlineGlyph glyph="spark" tint="soft" /></span>
            <ScrollHint href="#" label="Learn more" />
          </div>
          <div className="mt-6 grid max-w-sm gap-2"><Skeleton /><Skeleton className="w-2/3" /><Skeleton shape="block" className="h-20" /></div>
        </Block>

        <Block title="SegmentedControl · Accordion · ListRow · Card">
          <SegmentedControl items={[{ id: 'a', label: 'Um' }, { id: 'b', label: 'Dois' }, { id: 'c', label: 'Três' }]} value={tab} onChange={setTab} label="Exemplo" />
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Accordion items={[{ q: 'Pergunta de exemplo?', a: 'Resposta curta e direta.' }, { q: 'Outra pergunta?', a: 'Mais uma resposta.' }]} />
            <ul className="border-t border-line"><li><ListRow icon={Star} title="Título do item" desc="Descrição muted em até duas linhas." href="#" /></li></ul>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {(['outline', 'muted', 'soft', 'panel', 'elevated'] as const).map((t) => <Card key={t} tone={t} className="p-5"><Text tone="default">{t}</Text></Card>)}
          </div>
        </Block>

        <Block title={`Mockups web3 (${FEATURE_SCENES.length + 1})`}>
          <p className="mb-6 max-w-2xl text-muted">Cada cena dos FeatureRows isolada, no fundo da linha onde aparece (par = bg, ímpar = subtle). Design 500×474, zoom 1.2.</p>
          <div className="grid gap-6 lg:grid-cols-2">
            {FEATURE_SCENES.map((Scene, i) => (
              <figure key={FEATURE_SCENE_NAMES[i]} id={`mock-${FEATURE_SCENE_NAMES[i]}`} className={`rounded-media p-6 ring-1 ring-line ${i % 2 === 0 ? 'bg-bg' : 'bg-bg-subtle'}`}>
                <MockupStage zoom={G.scene.zoom} designW={G.scene.w} designH={G.scene.h} srLabel={FEATURE_SCENE_NAMES[i] ?? ""}>
                  <Scene />
                </MockupStage>
                <figcaption className="mt-4 text-label text-muted"><code>{FEATURE_SCENE_NAMES[i]}</code> · FeatureRow {i + 1}</figcaption>
              </figure>
            ))}
            <figure id="mock-VideoPlayerMock" className="rounded-media bg-bg p-6 ring-1 ring-line">
              <VideoPlayerMock />
              <figcaption className="mt-4 text-label text-muted"><code>VideoPlayerMock</code> · VideoCard</figcaption>
            </figure>
          </div>
        </Block>

        <Block title="Iceberg adaptativo (mini · side · full)">
          <div className="flex flex-wrap items-start gap-6">
            {([[220, 180], [320, 220], [520, 280]] as const).map(([w, h]) => (
              <figure key={w} id={`iceberg-${w}`} className="rounded-panel bg-surface p-4 ring-1 ring-line" style={{ width: w + 32 }}>
                <div style={{ height: h }}>
                  <Iceberg spec={ICEBERG_SPEC} fraction={1} label={`Iceberg ${w}px`} />
                </div>
                <figcaption className="mt-3 text-label text-muted">{`${w}×${h}px`}</figcaption>
              </figure>
            ))}
          </div>
        </Block>

        <Block title={`Docs (${Object.keys(docs).length})`}>
          <div className="grid gap-4 lg:grid-cols-2">
            {Object.entries(docs).map(([path, md]) => (
              <details key={path} className="rounded-panel border border-line bg-surface p-4">
                <summary className="cursor-pointer font-[var(--weight-title)]">{path.split('/').pop()}</summary>
                <pre className="mt-3 whitespace-pre-wrap text-label text-muted">{md}</pre>
              </details>
            ))}
          </div>
        </Block>
      </Container>
    </div>
  );
}
