import { Layers, ShieldAlert, Timer } from 'lucide-react';
import { Card, Container, Heading, IconTile, Reveal, Section, SectionHeader, Text } from '@/design-system/primitives';
import { problem } from '../content/site';

const ICONS = [Timer, ShieldAlert, Layers];
const TINTS = ['soft', 'viz4', 'field'] as const;

/** S04 — cabeçalho split + 3 cards de problema. */
export function Problem() {
  return (
    <Section id="problem" labelledBy="problem-title">
      <Container>
        <Reveal><SectionHeader id="problem-title" align="split" title={problem.title.text} subtitle={problem.sub.text} /></Reveal>
        <ul className="mt-12 grid gap-[var(--gap-card)] md:grid-cols-3">
          {problem.cards.map((c, i) => (
            <li key={c.title.text}>
              <Reveal delay={i * 0.08} className="h-full">
                <Card radius="md" className="flex h-full min-h-50 flex-col gap-4 p-6">
                  <IconTile icon={ICONS[i] ?? Timer} tint={TINTS[i]} />
                  <Heading level={3} size="h3" className="line-clamp-2">{c.title.text}</Heading>
                  <Text limit="cardBody">{c.body.text}</Text>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
