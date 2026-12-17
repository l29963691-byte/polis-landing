import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button, Container, Dialog } from '@/design-system/primitives';
import { nav } from '../content/site';
import { Logo } from './Logo';

/** S01 — sticky, blur, borda hairline após scrollY > 8; hambúrguer < 768 abre MobileMenu. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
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
      <Container className="flex h-[var(--nav-h)] items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block max-w-36 truncate rounded-pill px-3 py-2 text-cta font-[var(--weight-title)] text-muted transition-colors duration-[var(--dur-fast)] hover:bg-field hover:text-text">
                  {l.label.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button href="#top" size="sm">{nav.cta.text}</Button>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-pill hover:bg-field md:hidden"
            aria-label={nav.menuLabel.text}
            aria-expanded={menu}
            onClick={() => setMenu(true)}
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </Container>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
    </header>
  );
}

/** Sheet full-width, focus trap, Esc fecha, links de 56px, CTA no fim. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} title="Menu" closeLabel={nav.closeLabel.text} variant="sheet" className="flex flex-col">
      <nav aria-label="Mobile">
        <ul>
          {nav.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={onClose} className="flex h-14 items-center truncate border-b border-line text-body-lg">
                {l.label.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <Button href="#top" onClick={onClose} fullWidth size="lg" className="mt-6">{nav.cta.text}</Button>
    </Dialog>
  );
}
