import { useState, type FormEvent } from 'react';
import { CircleAlert, CircleCheck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Accordion, Button, Container, GradientBorderCard, Heading, Input, Reveal, Section, Text } from '@/design-system/primitives';
import { reserve, siteConfig } from '../content/site';
import { EMAIL_RE, HANDLE_RE, useSimulatedSubmit } from './useSimulatedSubmit';

type Fields = { first: string; last: string; email: string; handle: string; plan: string };
const EMPTY: Fields = { first: '', last: '', email: '', handle: '', plan: 'Personal' };
const f = reserve.form;

function validate(v: Fields): Partial<Record<keyof Fields, string>> {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!v.first.trim()) e.first = f.required.text;
  if (!v.last.trim()) e.last = f.required.text;
  if (!v.email.trim()) e.email = f.required.text;
  else if (!EMAIL_RE.test(v.email)) e.email = f.invalidEmail.text;
  if (!v.handle.trim()) e.handle = f.required.text;
  else if (!HANDLE_RE.test(v.handle)) e.handle = f.invalidHandle.text;
  return e;
}

/** S11 — FAQ (accordion) + formulário em borda gradiente. Mobile: formulário primeiro. */
export function Reserve() {
  const [v, setV] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const { state, setState, submit } = useSimulatedSubmit(() => {
    const e = validate(v);
    setErrors(e);
    return Object.keys(e).length === 0;
  });
  const busy = state === 'loading';
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setV((p) => ({ ...p, [k]: e.target.value }));
  const onSubmit = (e: FormEvent) => { e.preventDefault(); void submit(); };

  return (
    <Section id="reserve" labelledBy="reserve-title">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-[var(--gap-split)]">
        <Reveal className="order-2 lg:order-1">
          <Heading id="reserve-title" level={2} size="h1">{reserve.title.text}</Heading>
          <Accordion className="mt-8" items={reserve.faq.map((x) => ({ q: x.q.text, a: x.a.text }))} />
        </Reveal>

        <Reveal delay={0.08} className="order-1 lg:order-2">
          <GradientBorderCard>
            {state === 'success' ? (
              <div role="status" className="flex min-h-100 flex-col items-center justify-center gap-4 text-center">
                <CircleCheck aria-hidden className="size-12 text-action" />
                <Heading level={3} size="h3">{f.successTitle.text}</Heading>
                <Text limit="legal">{f.successBody.text}</Text>
                <Button variant="secondary" onClick={() => { setV(EMPTY); setState('idle'); }}>{f.back.text}</Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5" aria-labelledby="reserve-form-title">
                {state === 'error' && (
                  <p role="alert" className="flex items-center gap-2 rounded-field bg-field px-4 py-3 text-cta text-text">
                    <CircleAlert aria-hidden className="size-4 shrink-0" />{f.banner.text}
                  </p>
                )}
                <div className="flex flex-col gap-1">
                  <Heading id="reserve-form-title" level={3} size="h3">{f.title.text}</Heading>
                  <Text variant="body-sm" limit="legal">{f.sub.text}</Text>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label={f.first.text} name="given-name" autoComplete="given-name" required value={v.first} onChange={set('first')} error={errors.first} disabled={busy} />
                  <Input label={f.last.text} name="family-name" autoComplete="family-name" required value={v.last} onChange={set('last')} error={errors.last} disabled={busy} />
                </div>
                <Input label={f.email.text} type="email" name="email" autoComplete="email" required value={v.email} onChange={set('email')} error={errors.email} disabled={busy} />
                <Input
                  label={f.handle.text}
                  name="handle"
                  autoComplete="username"
                  required
                  maxLength={16}
                  value={v.handle}
                  onChange={(e) => setV((p) => ({ ...p, handle: e.target.value.toLowerCase() }))}
                  error={errors.handle}
                  hint={f.handleHint.text}
                  disabled={busy}
                  trailing={
                    <span className="flex shrink-0 items-center gap-2 text-cta text-muted">
                      <span>.{siteConfig.name.toLowerCase()}</span>
                      <span className="tabular text-label" aria-live="polite">{v.handle.length}/16</span>
                    </span>
                  }
                />
                <fieldset className="flex flex-col gap-2" disabled={busy}>
                  <legend className="mb-2 text-cta font-[var(--weight-title)]">{f.plan.text}</legend>
                  <div className="flex flex-wrap gap-2">
                    {f.plans.map((p) => {
                      const checked = v.plan === p.text;
                      return (
                        <label
                          key={p.text}
                          className={cn(
                            'inline-flex h-11 cursor-pointer items-center gap-2 rounded-pill px-5 text-cta font-[var(--weight-title)] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-action',
                            checked ? 'bg-action-soft text-action' : 'bg-field text-text hover:bg-field-hover',
                          )}
                        >
                          <input type="radio" name="plan" value={p.text} checked={checked} onChange={set('plan')} className="sr-only" />
                          <span aria-hidden className={cn('size-3 rounded-pill border-2', checked ? 'border-action bg-action' : 'border-gray')} />
                          {p.text}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                <Button type="submit" size="lg" loading={busy} className="self-center">{f.submit.text}</Button>
              </form>
            )}
          </GradientBorderCard>
        </Reveal>
      </Container>
    </Section>
  );
}
