import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { Button, Container, InlineGlyph, Input, ScrollHint } from '@/design-system/primitives';
import { hero } from '../content/site';
import { HeroMark } from '../layout/Logo';
import { ADDRESS_RE, EMAIL_RE, useSimulatedSubmit } from './useSimulatedSubmit';

/** Hero Muse: marca, H1 em 2 linhas com glifos, acesso (legenda · campo · legal · Continue) e "Learn more ↓" no rodapé. */
export function Hero() {
  const [value, setValue] = useState('');
  const { state, submit } = useSimulatedSubmit(() => EMAIL_RE.test(value) || ADDRESS_RE.test(value));
  const [p1, p2, p3] = hero.titleParts;
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void submit(); };

  return (
    <section id="top" aria-labelledby="hero-title" className="flex flex-col pb-8 pt-16 md:pt-24 lg:min-h-[var(--hero-min-h)] lg:pb-[3.3125rem] lg:pt-[10.375rem]">
      <Container className="flex flex-col items-center text-center">
        <HeroMark />
        <h1 id="hero-title" className="mt-10 text-display font-[var(--weight-title)] leading-[1.3] tracking-[-0.02em]">
          <span className="sm:whitespace-nowrap">
            {p1}
            <InlineGlyph glyph="orb" tint="viz4" rotate={-6} />
            {p2}
          </span>{' '}
          <br className="hidden sm:block" />
          <span className="sm:whitespace-nowrap">
            {p3}
            <InlineGlyph glyph="spark" tint="soft" rotate={10} />
          </span>
        </h1>

        <form onSubmit={onSubmit} noValidate className="mt-[4.25rem] flex w-full flex-col items-stretch sm:w-[var(--hero-field-w)]">
          <p className="text-cta text-muted">{hero.accessCaption.text}</p>
          <Input
            className="mt-5"
            size="lg"
            label={hero.inputLabel.text}
            hideLabel
            name="identity"
            autoComplete="email"
            placeholder={hero.placeholder.text}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={state === 'loading'}
            error={state === 'error' ? hero.error.text : undefined}
            maxLength={64}
          />
          <p className="mx-auto mt-3 max-w-80 text-label text-muted">
            {hero.legal.text}{' '}
            <a href="#showcase" className="text-action underline underline-offset-2">{hero.legalLink.text}</a>
          </p>
          <Button type="submit" size="lg" fullWidth loading={state === 'loading'} className="mt-5">{hero.cta.text}</Button>
          {state === 'success' && (
            <p role="status" className="mt-3 inline-flex items-center justify-center gap-1.5 text-cta text-action">
              <Check aria-hidden className="size-4" />{hero.success.text}
            </p>
          )}
        </form>
      </Container>
      <div className="mt-16 flex justify-center lg:mt-auto">
        <ScrollHint href="#showcase" label={hero.scrollHint.text} />
      </div>
    </section>
  );
}
