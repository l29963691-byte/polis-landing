import { Button, Container, Heading, Reveal } from '@/design-system/primitives';
import { finalCta } from '../content/site';

/** FinalCTA Muse: título centralizado + um botão primário. */
export function FinalCta() {
  return (
    <section id="cta" aria-labelledby="cta-title" className="pb-24 pt-40 lg:pb-[14.4375rem] lg:pt-[22rem]">
      <Container size="narrow" className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center">
          <Heading id="cta-title" level={2} size="h1">{finalCta.title.text}</Heading>
          <Button href="#top" size="lg" className="mt-8 w-72 max-w-full">{finalCta.cta.text}</Button>
        </Reveal>
      </Container>
    </section>
  );
}
