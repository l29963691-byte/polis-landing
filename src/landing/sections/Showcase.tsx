import { Container, Reveal, Section, SectionHeader } from '@/design-system/primitives';
import { showcase, siteConfig } from '../content/site';
import { BrowserFrame, DashboardMock, FloatingStat, G, MockupStage } from '../mockups';

/** S03 — painel em gradiente Muse com wordmark, navegador cortado embaixo e stats flutuantes. */
export function Showcase() {
  return (
    <Section id="showcase" labelledBy="showcase-title">
      <Container>
        <Reveal><SectionHeader id="showcase-title" title={showcase.title.text} subtitle={showcase.sub.text} /></Reveal>
        <Reveal delay={0.08}>
          <div className="relative mt-12 overflow-hidden rounded-xl border border-line bg-gradient-panel px-6 pt-10 md:px-12 md:pt-16 lg:min-h-[26.25rem]">
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-6 select-none text-center text-[calc(var(--font-display)*2.5)] leading-none tracking-[-0.04em] text-text opacity-[.06]">
              {siteConfig.name}
            </span>
            <div className="relative mx-auto w-full lg:w-4/5">
              <MockupStage designW={G.browser.w} designH={G.browser.h} visibleH={380} crop="bottom" srLabel={showcase.srMockup.text}>
                <BrowserFrame><DashboardMock /></BrowserFrame>
              </MockupStage>
            </div>
            <div aria-hidden className="absolute left-4 top-1/3 hidden -rotate-3 md:block lg:left-8">
              <FloatingStat index={0} />
            </div>
            <div aria-hidden className="absolute bottom-10 right-8 hidden rotate-3 lg:block">
              <FloatingStat index={2} />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
