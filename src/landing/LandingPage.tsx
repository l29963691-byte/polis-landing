import { nav } from './content/site';
import { Footer } from './layout/Footer';
import { Navbar } from './layout/Navbar';
import { FinalCta, Hero, Learn, Showcase, Splits, Video } from './sections';

/** Landing no layout da página de referência Muse: hero · showcase · 6 FeatureRows · vídeo · learn · CTA · footer. */
export function LandingPage() {
  return (
    <>
      <a href="#main" className="sr-only z-[var(--z-modal)] rounded-pill bg-action px-4 py-2 text-on-action focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {nav.skip.text}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Showcase />
        <Splits />
        <Video />
        <Learn />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
