import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/cn';
import { Card, Container, Heading, Reveal, Section, SectionHeader, SegmentedControl, Text, type CardProps } from '@/design-system/primitives';
import { dur, ease } from '@/design-system/tokens';
import { persona } from '../content/site';
import { AttestationCard, CreateVaultCard, G, InboxCard, MockupStage, NftCard } from '../mockups';

type Tab = (typeof persona.tabs)[number]['id'];

const CARDS: { tone: CardProps['tone']; span: string; mock: (v: Tab) => ReactNode; w: number; h: number; sr: string }[] = [
  { tone: 'muted', span: 'lg:col-span-7', w: G.createVault.w, h: G.createVault.h, sr: 'Read-only create vault form.', mock: (v) => <CreateVaultCard variant={v} /> },
  { tone: 'soft', span: 'lg:col-span-5', w: G.nft.w, h: G.nft.h, sr: 'Generated asset card.', mock: (v) => <NftCard variant={v} /> },
  { tone: 'panel', span: 'lg:col-span-5', w: G.inbox.w, h: G.inbox.h, sr: 'Inbox with tabs and notifications.', mock: () => <InboxCard /> },
  { tone: 'muted', span: 'lg:col-span-7', w: G.attestation.w, h: G.attestation.h, sr: 'Five-star attestation review card.', mock: () => <AttestationCard /> },
];

/** S09 — bento persona com SegmentedControl Personal | Business; troca só copy e dados. */
export function Persona() {
  const [tab, setTab] = useState<Tab>('personal');
  const items = persona.tabs.map((t) => ({ id: t.id, label: t.label.text }));
  return (
    <Section id="persona" labelledBy="persona-title">
      <Container>
        <Reveal>
          <SectionHeader id="persona-title" title={persona.title.text} subtitle={persona.sub.text} />
          <div className="mt-8 flex justify-center">
            <SegmentedControl items={items} value={tab} onChange={setTab} label={persona.title.text} idBase="persona" />
          </div>
        </Reveal>
        <div id={`persona-panel-${tab}`} role="tabpanel" aria-labelledby={`persona-tab-${tab}`} className="mt-10 grid gap-[var(--gap-card)] md:grid-cols-2 lg:grid-cols-12">
          {CARDS.map((c, i) => {
            const copy = persona.cards[tab][i]!;
            return (
              <Card key={i} tone={c.tone} className={cn('flex min-h-90 flex-col p-7', c.span)}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={tab}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: dur.fast + 0.05, ease: ease.standard }}
                    className="flex h-full flex-1 flex-col gap-6"
                  >
                    <div className="flex max-w-sm flex-col gap-2">
                      <Heading level={3} size="h3" className="line-clamp-2">{copy.title.text}</Heading>
                      <Text limit="bentoBody">{copy.body.text}</Text>
                    </div>
                    <div className="mt-auto -mb-7 -mr-7 self-end pl-6" style={{ width: `min(100% + 1.75rem, ${c.w + 28}px)` }}>
                      <MockupStage designW={c.w} designH={c.h} align="end" visibleH={Math.min(c.h, 220)} crop="bottom" srLabel={c.sr}>
                        {c.mock(tab)}
                      </MockupStage>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
