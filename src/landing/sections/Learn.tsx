import { ChevronRight, PenLine, ShieldCheck, ShieldHalf, Check } from 'lucide-react';
import { Container, Heading, ListRow, Reveal, Text } from '@/design-system/primitives';
import { learn } from '../content/site';

const ICONS = [PenLine, ShieldCheck, ShieldHalf, Check];

/** Learn more Muse: título sticky à esquerda + link azul; 4 ListRow plain à direita. */
export function Learn() {
  return (
    <section id="learn" aria-labelledby="learn-title" className="pt-24 lg:pt-[12rem]">
      <Container className="grid max-w-[82rem] gap-10 lg:grid-cols-[5fr_7fr] lg:gap-8">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+var(--space-7))] lg:self-start lg:pt-16">
          <Reveal>
            <Heading id="learn-title" level={2} size="h1" className="max-w-[12ch] leading-[1.25]">{learn.title.text}</Heading>
            <Text variant="body-lg" limit="sectionSub" className="mt-4 max-w-[24rem]">{learn.sub.text}</Text>
            <a href="#learn" className="mt-6 inline-flex min-h-[var(--hit-min)] items-center gap-1 text-cta text-action hover:underline">
              {learn.link.text}<ChevronRight aria-hidden className="size-4" />
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.08}>
          <ul>
            {learn.rows.map((r, i) => (
              <li key={r.title.text}>
                <ListRow variant="plain" icon={ICONS[i] ?? Check} title={r.title.text} desc={r.desc.text} href="#learn" divider={i < learn.rows.length - 1} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
