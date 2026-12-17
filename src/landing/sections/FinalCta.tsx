import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Avatar, Button, Container, Heading, Input, Reveal, Section, Text, TINT_ORDER } from '@/design-system/primitives';
import { finalCta } from '../content/site';
import { avatars } from '../content/mock-data';
import { AssetArt } from '../mockups';
import { EMAIL_RE, useSimulatedSubmit } from './useSimulatedSubmit';

/** Posições em % das 8 peças flutuantes (ocultas < 768). */
const TILES = [
  'left-[4%] top-[12%]', 'left-[12%] top-[48%]', 'left-[3%] bottom-[10%]', 'left-[18%] bottom-[28%]',
  'right-[4%] top-[14%]', 'right-[14%] top-[46%]', 'right-[3%] bottom-[12%]', 'right-[20%] bottom-[30%]',
];

/** S13 — CTA final Muse: título centralizado + input + botão primário, tiles flutuando. */
export function FinalCta() {
  const [email, setEmail] = useState('');
  const { state, submit } = useSimulatedSubmit(() => EMAIL_RE.test(email));
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void submit(); };
  return (
    <Section id="cta" labelledBy="cta-title" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {TILES.map((pos, i) => (
          <span key={pos} className={cn('absolute', pos)} style={{ animation: `float-y 6s ease-in-out ${i * 0.6}s infinite` }}>
            {i % 2 === 0 ? (
              <Avatar initials={avatars[i] ?? 'LO'} size={56} tint={TINT_ORDER[i % TINT_ORDER.length]} className="shadow-float" />
            ) : (
              <span className="block size-16 overflow-hidden rounded-panel shadow-float"><AssetArt seed={i} className="h-full w-full" /></span>
            )}
          </span>
        ))}
      </div>
      <Container size="narrow" className="relative text-center">
        <Reveal>
          <Heading id="cta-title" level={2} size="h1">{finalCta.title.text}</Heading>
          <Text variant="body-lg" limit="sectionSub" className="mx-auto mt-4 max-w-lg">{finalCta.sub.text}</Text>
          <form onSubmit={onSubmit} noValidate className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row sm:items-start">
            <Input
              label={finalCta.inputLabel.text}
              hideLabel
              type="email"
              name="email"
              autoComplete="email"
              placeholder={finalCta.placeholder.text}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={state === 'error' ? finalCta.error.text : undefined}
              disabled={state === 'loading'}
              className="text-left"
            />
            <Button type="submit" loading={state === 'loading'} className="shrink-0">{finalCta.cta.text}</Button>
          </form>
          {state === 'success' && (
            <p role="status" className="mt-3 inline-flex items-center gap-1.5 text-cta text-action"><Check aria-hidden className="size-4" />{finalCta.success.text}</p>
          )}
        </Reveal>
      </Container>
    </Section>
  );
}
