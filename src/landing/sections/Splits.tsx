import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Container, Heading, Reveal, Text } from '@/design-system/primitives';
import { splits } from '../content/site';
import {
  BrowserSnippet, ChainGrid, ChatThread, G, GoalList, IdeasCard, KeyVaultCard, MockupStage, NftCard, PhoneFrame, TxApprovalCard,
} from '../mockups';

const PHONE_SCENE = { w: 420, h: 560 };

const SCENES: { w: number; h: number; node: ReactNode; crop?: 'bottom' }[] = [
  {
    ...PHONE_SCENE, crop: 'bottom',
    node: (
      <div className="relative h-full w-full">
        <PhoneFrame className="absolute left-16 top-0"><ChatThread /></PhoneFrame>
        <BrowserSnippet className="absolute bottom-24 left-0 -rotate-2" />
      </div>
    ),
  },
  {
    ...PHONE_SCENE, crop: 'bottom',
    node: (
      <div className="relative h-full w-full">
        <PhoneFrame className="absolute left-0 top-0">
          <div className="p-5"><p className="text-title">Collection</p><div className="mt-3 grid grid-cols-2 gap-2">{[0, 1, 2, 3].map((i) => <span key={i} className="aspect-square rounded-panel bg-field" />)}</div></div>
        </PhoneFrame>
        <NftCard className="absolute right-0 top-28 rotate-3" />
        <svg aria-hidden viewBox="0 0 80 80" className="absolute bottom-20 right-16 size-24">
          <circle cx="40" cy="44" r="30" fill="var(--viz-4)" />
          <circle cx="31" cy="40" r="4" fill="var(--viz-ink)" />
          <circle cx="49" cy="40" r="4" fill="var(--viz-ink)" />
          <path d="M32 52q8 6 16 0" stroke="var(--viz-ink)" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    ),
  },
  {
    ...PHONE_SCENE, crop: 'bottom',
    node: (
      <div className="relative h-full w-full">
        <PhoneFrame className="absolute left-1/2 top-0 -translate-x-1/2"><TxApprovalCard className="mx-auto mt-3 border-0" /></PhoneFrame>
      </div>
    ),
  },
  { w: 380, h: 400, node: <div className="flex h-full items-center justify-center"><KeyVaultCard /></div> },
  {
    w: 440, h: 400,
    node: (
      <div className="relative h-full w-full">
        <GoalList className="absolute left-0 top-10" />
        <IdeasCard className="absolute right-0 top-28" />
      </div>
    ),
  },
  { w: G.chainGrid.w, h: G.chainGrid.h, node: <ChainGrid /> },
];

/** S07 — 6 blocos alternados texto ⟷ mockup. Mobile: texto sempre primeiro. */
export function Splits() {
  return (
    <section aria-label="Product details" className="bg-bg">
      {splits.blocks.map((b, i) => {
        const scene = SCENES[i]!;
        const mockLeft = i % 2 === 0;
        const id = `split-${i}`;
        return (
          <div key={id} className={cn('py-[var(--section-y)]', i > 0 && 'border-t border-line')}>
            <Container className="grid items-center gap-[var(--gap-split)] md:grid-cols-2">
              <Reveal className={cn('flex max-w-110 flex-col gap-4', mockLeft && 'md:order-2', 'md:justify-self-center')}>
                <Heading id={id} level={2} size="h2">{b.title.text}</Heading>
                <Text variant="body-lg" limit="splitBody">{b.body.text}</Text>
                {i === 3 && (
                  <a href="#learn" className="inline-flex min-h-[var(--hit-min)] max-w-full items-center gap-1 self-start text-cta font-[var(--weight-title)] text-action hover:underline">
                    <span className="truncate">{splits.vaultLink.text}</span><ArrowRight aria-hidden className="size-4" />
                  </a>
                )}
              </Reveal>
              <Reveal delay={0.08} y={24} className={cn('flex min-h-80 items-center rounded-xl bg-gradient-panel p-6 md:min-h-120', mockLeft && 'md:order-1')}>
                <MockupStage designW={scene.w} designH={scene.h} crop={scene.crop} srLabel={splits.srMockups[i]?.text ?? ''}>
                  {scene.node}
                </MockupStage>
              </Reveal>
            </Container>
          </div>
        );
      })}
    </section>
  );
}
