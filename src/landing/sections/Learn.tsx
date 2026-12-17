import { BookOpen, Compass, ShieldCheck } from 'lucide-react';
import { Container, Heading, ListRow, Reveal, Section, Text } from '@/design-system/primitives';
import { learn } from '../content/site';

const ICONS = [Compass, ShieldCheck, BookOpen];

/** S12 — título sticky (≥1024) + 3 ListRow com divisórias. */
export function Learn() {
  return (
    <Section id="learn" labelledBy="learn-title">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-[var(--gap-split)]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <Heading id="learn-title" level={2} size="h1">{learn.title.text}</Heading>
            <Text variant="body-lg" limit="sectionSub" className="mt-4">{learn.sub.text}</Text>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <ul className="border-t border-line">
            {learn.rows.map((r, i) => (
              <li key={r.title.text}>
                <ListRow icon={ICONS[i] ?? Compass} title={r.title.text} desc={r.desc.text} href="#top" />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}
