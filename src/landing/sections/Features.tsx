import type { ReactNode } from 'react';
import { Bell, Fingerprint, Zap } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Card, Chip, Container, Heading, IconTile, Reveal, Section, SectionHeader, Text } from '@/design-system/primitives';
import { features } from '../content/site';
import { ActivityFeed, BrandTile, FloatingStat, MockupStage, PhoneFrame, PortfolioBarChart, ReportCard, WalletCard } from '../mockups';

const SR = [
  'Two floating stat cards around the brand tile.',
  'Phone with icons orbiting a central tile.',
  'Stack of activity lists fading out.',
  'Report card over a phone screen.',
  'Portfolio bar chart over a phone screen.',
];

/** Cenas de mockup em coordenadas de design (320×240 linha 1, 320×280 linha 2). */
const SCENES: { w: number; h: number; node: ReactNode; crop?: 'bottom' | 'none' }[] = [
  {
    w: 320, h: 240,
    node: (
      <div className="relative h-full w-full">
        <FloatingStat index={0} className="absolute left-2 top-10 -rotate-4" />
        <BrandTile className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
        <FloatingStat index={1} className="absolute bottom-8 right-2 rotate-4" />
      </div>
    ),
  },
  {
    w: 320, h: 240, crop: 'bottom',
    node: (
      <div className="relative h-full w-full">
        <PhoneFrame className="absolute left-1/2 top-6 -translate-x-1/2 scale-90 origin-top"><WalletCard className="mx-auto mt-4 scale-95" /></PhoneFrame>
        {[Bell, Zap, Fingerprint].map((I, i) => (
          <span key={i} className={cn('absolute flex size-11 items-center justify-center rounded-pill border border-line bg-surface text-action shadow-float', ['left-6 top-10', 'right-6 top-16', 'left-10 bottom-14'][i])}>
            <I className="size-5" />
          </span>
        ))}
        <span className="absolute left-1/2 top-[45%] -translate-x-1/2"><IconTile icon={Zap} size={56} tint="action" /></span>
      </div>
    ),
  },
  {
    w: 320, h: 240, crop: 'bottom',
    node: (
      <div className="relative h-full w-full">
        <ActivityFeed className="absolute left-0 top-0 opacity-60" />
        <ActivityFeed className="absolute left-3 top-6 opacity-80" />
        <ActivityFeed className="absolute left-6 top-12 shadow-float" />
      </div>
    ),
  },
  {
    w: 320, h: 280, crop: 'bottom',
    node: (
      <div className="relative h-full w-full">
        <PhoneFrame className="absolute right-0 top-6"><div className="flex flex-col gap-2 p-4">{[0, 1, 2, 3].map((i) => <span key={i} className="h-10 rounded-field bg-field" />)}</div></PhoneFrame>
        <ReportCard className="absolute left-0 top-16 shadow-float" />
      </div>
    ),
  },
  {
    w: 320, h: 280, crop: 'bottom',
    node: (
      <div className="relative h-full w-full">
        <PhoneFrame className="absolute right-0 top-6"><div className="flex flex-col gap-2 p-4">{[0, 1, 2, 3].map((i) => <span key={i} className="h-10 rounded-field bg-field" />)}</div></PhoneFrame>
        <PortfolioBarChart className="absolute left-0 top-20 shadow-float" />
      </div>
    ),
  },
];

/** S06 — grid 3 + 2 (finerrr → Muse). Tablet: 2+1; mobile: 1 coluna. */
export function Features() {
  return (
    <Section id="features" tone="subtle" labelledBy="features-title">
      <Container>
        <Reveal>
          <SectionHeader id="features-title" eyebrow={<Chip>{features.chip.text}</Chip>} title={features.title.text} subtitle={features.sub.text} />
        </Reveal>
        <ul className="mt-12 grid gap-[var(--gap-card)] md:grid-cols-2 lg:grid-cols-6">
          {features.cards.map((c, i) => {
            const scene = SCENES[i]!;
            const row2 = i >= 3;
            return (
              <li key={c.title.text} className={cn(row2 ? 'md:col-span-2 lg:col-span-3' : 'lg:col-span-2', i === 2 && 'md:col-span-2 lg:col-span-2')}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <Card radius="lg" className={cn('flex h-full flex-col', row2 && 'sm:flex-row')}>
                    <div className={cn('flex flex-col gap-2 p-6', row2 && 'sm:w-1/2 sm:justify-end')}>
                      <Heading level={3} size="h3" className="line-clamp-2">{c.title.text}</Heading>
                      <Text limit="bentoBody">{c.body.text}</Text>
                    </div>
                    <div className={cn(row2 ? 'mt-auto sm:w-1/2 sm:pt-6' : 'order-first')}>
                      <div className={cn('bg-gradient-panel', row2 ? 'h-70' : 'h-60')}>
                        <MockupStage designW={scene.w} designH={scene.h} crop={scene.crop} srLabel={SR[i] ?? ''} className="h-full">
                          {scene.node}
                        </MockupStage>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
