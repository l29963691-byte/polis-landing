import { nav } from './content/site';
import { Footer } from './layout/Footer';
import { Navbar } from './layout/Navbar';
import { WalletModalProvider } from './layout/WalletModal';
import { Audience, Benefits, Features, FinalCta, Hero, Learn, Persona, Problem, Reserve, Showcase, Splits, Video } from './sections';

/** Landing: 14 seções na ordem da Guidelines §7 (S01 Navbar … S14 Footer). */
export function LandingPage() {
  return (
    <WalletModalProvider>
      <a href="#main" className="sr-only z-[var(--z-modal)] rounded-pill bg-action px-4 py-2 text-on-action focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        {nav.skip.text}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Showcase />
        <Problem />
        <Audience />
        <Features />
        <Splits />
        <Benefits />
        <Persona />
        <Video />
        <Reserve />
        <Learn />
        <FinalCta />
      </main>
      <Footer />
    </WalletModalProvider>
  );
}
