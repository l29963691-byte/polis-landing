import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { AvatarStack, Button, Chip, Container, InlineGlyph, Input, ScrollHint, Text } from '@/design-system/primitives';
import { hero } from '../content/site';
import { avatars } from '../content/mock-data';
import { Monogram } from '../layout/Logo';
import { useWalletModal } from '../layout/WalletModal';
import { ADDRESS_RE, EMAIL_RE, useSimulatedSubmit } from './useSimulatedSubmit';

/** S02 — hero centralizado estilo Muse; único h1 da página. */
export function Hero() {
  const [value, setValue] = useState('');
  const { open } = useWalletModal();
  const { state, submit } = useSimulatedSubmit(() => EMAIL_RE.test(value) || ADDRESS_RE.test(value));
  const [p1, p2, p3] = hero.titleParts;
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void submit(); };

  return (
    <section id="top" aria-labelledby="hero-title" className="pb-12 pt-16 md:pt-24 lg:min-h-[40rem]">
      <Container size="narrow" className="flex flex-col items-center text-center">
        <Monogram size={56} />
        <Chip tone="action" className="mt-6">{hero.badge.text}</Chip>
        <h1 id="hero-title" className="mt-5 text-display tracking-[-0.025em]">
          {p1}
          <InlineGlyph glyph="orb" tint="viz4" rotate={-8} /> {p2} {p3}
          <InlineGlyph glyph="spark" tint="soft" rotate={8} />
        </h1>
        <Text variant="body-lg" limit="heroSub" className="mt-5 max-w-xl">{hero.sub.text}</Text>

        <form onSubmit={onSubmit} noValidate className="mt-10 flex w-full flex-col items-stretch gap-3 sm:w-80">
          <p className="text-cta text-muted">{hero.accessCaption.text}</p>
          <Input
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
          <Button type="submit" size="lg" fullWidth loading={state === 'loading'}>{hero.cta.text}</Button>
          {state === 'success' && (
            <p role="status" className="inline-flex items-center justify-center gap-1.5 text-cta text-action">
              <Check aria-hidden className="size-4" />{hero.success.text}
            </p>
          )}
          <button type="button" onClick={open} className="mx-auto min-h-[var(--hit-min)] rounded-pill px-4 text-cta font-[var(--weight-title)] text-action hover:bg-action-soft">
            {hero.connect.text}
          </button>
          <Text variant="caption" limit="legal" className="font-normal">{hero.legal.text}</Text>
        </form>

        <div className="mt-8 flex items-center gap-3">
          <AvatarStack items={avatars} max={5} />
          <Text variant="body-sm" limit="legal">{hero.social.text}</Text>
        </div>
        <div className="mt-12">
          <ScrollHint href="#showcase" label={hero.scrollHint.text} />
        </div>
      </Container>
    </section>
  );
}
