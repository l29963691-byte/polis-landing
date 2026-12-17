import { lazy, Suspense } from 'react';
import { LandingPage } from './landing/LandingPage';

const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage'));

/** Roteamento mínimo por pathname: "/" landing · "/design-system" catálogo. Workspace POLIS virá em "/app". */
export function App() {
  const path = typeof window === 'undefined' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/design-system') {
    return (
      <Suspense fallback={null}>
        <DesignSystemPage />
      </Suspense>
    );
  }
  return <LandingPage />;
}
