import { Avatar, Container, Marquee, Reveal, Section, SectionHeader, TINT_ORDER } from '@/design-system/primitives';
import { audience } from '../content/site';

/** S05 — duas linhas de marquee em direções opostas; estático com reduced-motion. */
export function Audience() {
  return (
    <Section id="audience" labelledBy="audience-title">
      <Container><Reveal><SectionHeader id="audience-title" title={audience.title.text} /></Reveal></Container>
      <div className="mx-auto mt-10 flex max-w-[var(--container-wide)] flex-col gap-3">
        {audience.rows.map((row, r) => (
          <Marquee
            key={r}
            label={`${audience.title.text} ${r + 1}`}
            direction={r === 0 ? 'left' : 'right'}
            items={row.map((chip, i) => (
              <span className="inline-flex h-12 items-center gap-2 rounded-pill border border-line bg-surface pl-2 pr-4">
                <Avatar initials={chip.text.slice(0, 2)} size={32} tint={TINT_ORDER[(i + r) % TINT_ORDER.length]} />
                <span className="max-w-40 truncate text-cta font-[var(--weight-title)]">{chip.text}</span>
              </span>
            ))}
          />
        ))}
      </div>
    </Section>
  );
}
