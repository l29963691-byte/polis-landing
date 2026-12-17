import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { Button, Container } from '@/design-system/primitives';
import { nav } from '../content/site';
import { Logo } from './Logo';

/** TopBar Muse: logo pequeno à esquerda, "Log in" pílula à direita. Borda hairline após scrollY > 8. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header
      className={cn(
        'sticky top-0 z-[var(--z-nav)] border-b bg-bg/80 backdrop-blur-md transition-colors duration-[var(--dur-base)]',
        scrolled ? 'border-line' : 'border-transparent',
      )}
    >
      <Container size="site" className="flex h-[var(--nav-h)] items-center justify-between gap-4">
        <Logo size="sm" />
        <Button href="#top" size="sm">{nav.cta.text}</Button>
      </Container>
    </header>
  );
}
