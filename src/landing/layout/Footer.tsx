import { Container } from '@/design-system/primitives';
import { footer } from '../content/site';
import { Logo } from './Logo';

/** S14 — linha mínima, links muted. */
export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div className="flex max-w-xs flex-col gap-3">
            <Logo />
            <p className="line-clamp-2 text-cta text-muted">{footer.tagline.text}</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <nav key={col.title.text} aria-label={col.title.text}>
                <h2 className="mb-3 text-cta text-text">{col.title.text}</h2>
                <ul className="flex flex-col gap-1">
                  {col.links.map((l) => (
                    <li key={l.label.text}>
                      <a href={l.href} className="block max-w-full truncate py-1.5 text-cta text-muted transition-colors hover:text-text" title={l.label.text}>
                        {l.label.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-line pt-6 text-cta text-muted sm:flex-row">
          <span>{footer.copyright.text}</span>
          <span>{footer.from.text}</span>
        </div>
      </Container>
    </footer>
  );
}
