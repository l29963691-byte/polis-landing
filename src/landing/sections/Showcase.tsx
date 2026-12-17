import { Container, Reveal, SectionHeader } from '@/design-system/primitives';
import { showcase, siteConfig } from '../content/site';

/** Showcase Muse: fundo subtle, título centralizado e MediaPanel em gradiente só com o wordmark. */
export function Showcase() {
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="bg-bg-subtle pb-[7rem] pt-16">
      <Container size="media">
        <Reveal><SectionHeader id="showcase-title" title={showcase.title.text} subtitle={showcase.sub.text} /></Reveal>
        <Reveal delay={0.08}>
          <div
            role="img"
            aria-label={showcase.srMockup.text}
            className="mt-12 flex aspect-[16/10] items-center justify-center rounded-media bg-gradient-showcase lg:aspect-auto lg:h-[var(--showcase-panel-h)]"
          >
            <span aria-hidden className="select-none text-[calc(var(--font-display)*1.45)] font-[var(--weight-title)] leading-none tracking-[-0.02em] text-text">
              {siteConfig.name}
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
