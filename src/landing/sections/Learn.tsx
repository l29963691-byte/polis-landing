import { ChevronRight, PenLine, ShieldCheck, ShieldHalf, Check } from 'lucide-react';
import { Container, Heading, Reveal, Text } from '@/design-system/primitives';
import { learn } from '../content/site';

const ICONS = [PenLine, ShieldCheck, ShieldHalf, Check];

/** Learn more Muse: título sticky à esquerda + link azul; 4 linhas (ícone · título · descrição · chevron) à direita. */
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
            {learn.rows.map((r, i) => {
              const Icon = ICONS[i] ?? Check;
              return (
                <li key={r.title.text} className="border-b border-line last:border-0">
                  <a href="#learn" className="group flex items-start gap-4 py-10">
                    <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-muted" />
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="truncate text-body font-[var(--weight-title)] text-text" title={r.title.text}>{r.title.text}</span>
                      <span className="line-clamp-2 text-cta text-muted">{r.desc.text}</span>
                    </span>
                    <ChevronRight aria-hidden className="size-5 shrink-0 self-center text-muted transition-transform duration-[var(--dur-fast)] group-hover:translate-x-0.5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
