import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Container, Heading, Reveal, Text } from '@/design-system/primitives';
import { splits } from '../content/site';
import { FEATURE_SCENES, G, MockupStage } from '../mockups';

/**
 * 6 FeatureRows Muse. Linhas pares: fundo bg, mockup à esquerda. Ímpares: fundo subtle, mockup à direita.
 * Mobile: texto sempre primeiro.
 */
export function Splits() {
  return (
    <div id="features">
      {splits.blocks.map((b, i) => {
        const Scene = FEATURE_SCENES[i]!;
        const mockLeft = i % 2 === 0;
        const id = `split-${i}`;
        return (
          <section key={id} aria-labelledby={id} className={cn('flex items-center py-16 lg:min-h-[var(--feature-row-h)] lg:py-0', mockLeft ? 'bg-bg' : 'bg-bg-subtle')}>
            <Container size="site" className="grid items-center gap-10 md:grid-cols-2 md:gap-[var(--gap-split)]">
              <Reveal className={cn('flex flex-col gap-4', mockLeft && 'md:order-2')}>
                <Heading id={id} level={2} size="h2" className="max-w-[36rem] leading-[1.3]">{b.title.text}</Heading>
                <Text variant="body-lg" limit="splitBody" className="max-w-[38rem]">{b.body.text}</Text>
                {i === 3 && (
                  <a href="#learn" className="inline-flex min-h-[var(--hit-min)] max-w-full items-center gap-1 self-start text-cta text-action hover:underline">
                    <span className="truncate">{splits.vaultLink.text}</span><ChevronRight aria-hidden className="size-4" />
                  </a>
                )}
              </Reveal>
              <Reveal delay={0.08} y={24} className={cn('flex justify-center', mockLeft && 'md:order-1')}>
                <div className="w-full">
                  <MockupStage zoom={G.scene.zoom} designW={G.scene.w} designH={G.scene.h} srLabel={splits.srMockups[i]?.text ?? ''}>
                    <Scene />
                  </MockupStage>
                </div>
              </Reveal>
            </Container>
          </section>
        );
      })}
    </div>
  );
}
