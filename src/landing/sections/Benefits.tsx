import { Check, Circle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Card, Chip, Container, Heading, Reveal, Section, SectionHeader, Text } from '@/design-system/primitives';
import { benefits } from '../content/site';
import { goals } from '../content/mock-data';
import { ActivityFeed, FloatingStat, G, MockupStage, PhoneFrame, TrendingCard, WalletCard } from '../mockups';

function CardText({ i }: { i: number }) {
  const c = benefits.cards[i]!;
  return (
    <div className="flex flex-col gap-2">
      <Heading level={3} size="h3" className="line-clamp-2">{c.title.text}</Heading>
      <Text limit="bentoBody">{c.body.text}</Text>
    </div>
  );
}

/** S08 — bento 12 colunas: tall (4×2), wide (8), dois cards (4+4). */
export function Benefits() {
  return (
    <Section id="benefits" tone="subtle" labelledBy="benefits-title">
      <Container>
        <Reveal>
          <SectionHeader id="benefits-title" eyebrow={<Chip>{benefits.chip.text}</Chip>} title={benefits.title.text} subtitle={benefits.sub.text} />
        </Reveal>
        <div className="mt-12 grid gap-[var(--gap-card)] md:grid-cols-2 lg:grid-cols-12">
          {/* tall */}
          <Card tone="muted" className="flex flex-col justify-between gap-6 p-7 md:row-span-2 lg:col-span-4 lg:min-h-160">
            <MockupStage designW={G.phone.w} designH={440} crop="top" srLabel="Phone with wallet balance and recent activity." className="-mt-7">
              <div className="relative h-full w-full">
                <PhoneFrame className="absolute left-0" style={{ top: 440 - G.phone.h }}>
                  <div className="flex flex-col items-center gap-3 p-3"><WalletCard /><ActivityFeed style={{ width: G.wallet.w }} rows={3} /></div>
                </PhoneFrame>
              </div>
            </MockupStage>
            <CardText i={0} />
          </Card>
          {/* wide */}
          <Card tone="muted" className="flex flex-col gap-6 p-7 sm:flex-row lg:col-span-8">
            <div className="sm:w-1/2 sm:self-end"><CardText i={1} /></div>
            <div className="relative sm:w-1/2">
              <MockupStage designW={320} designH={300} crop="bottom" srLabel="Trending tokens card over a phone.">
                <div className="relative h-full w-full">
                  <div className="absolute right-0 top-0 origin-top-right scale-75"><PhoneFrame><span className="block h-full" /></PhoneFrame></div>
                  <TrendingCard className="absolute left-0 top-16 shadow-float" />
                </div>
              </MockupStage>
            </div>
          </Card>
          {/* two small */}
          <Card tone="muted" className="flex flex-col gap-6 p-7 lg:col-span-4">
            <MockupStage designW={280} designH={200} srLabel="Floating stat and a to-do checklist.">
              <div className="relative h-full w-full">
                <div className="absolute right-0 top-0 w-48 rounded-panel border border-line bg-surface p-3">
                  <p className="text-cta font-[var(--weight-title)]">{benefits.todoTitle.text}</p>
                  {goals.slice(0, 3).map((g) => (
                    <p key={g.label} className="mt-2 flex items-center gap-2 text-label">
                      {g.done ? <Check className="size-4 text-action" /> : <Circle className="size-4 text-gray" />}
                      <span className={cn('truncate', g.done && 'text-muted line-through')}>{g.label}</span>
                    </p>
                  ))}
                </div>
                <FloatingStat index={0} className="absolute bottom-2 left-0 -rotate-3" />
              </div>
            </MockupStage>
            <CardText i={2} />
          </Card>
          <Card tone="muted" className="flex flex-col gap-6 p-7 lg:col-span-4">
            <MockupStage designW={280} designH={200} srLabel="Total earning stat card.">
              <div className="flex h-full items-center justify-center"><FloatingStat index={1} className="scale-125" /></div>
            </MockupStage>
            <CardText i={3} />
          </Card>
        </div>
      </Container>
    </Section>
  );
}
