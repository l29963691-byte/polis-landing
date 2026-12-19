import { lazy, Suspense } from 'react';
import { LandingPage } from './landing/LandingPage';

const DesignSystemPage = lazy(() => import('./pages/DesignSystemPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));

/** Roteamento mínimo por pathname: "/" landing · "/design-system" catálogo · "/dashboard" (alias "/app") workspace POLIS. */
export function App() {
  const path = typeof window === 'undefined' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/dashboard' || path === '/app') {
    return (
      <Suspense fallback={null}>
        <DashboardPage />
      </Suspense>
    );
  }
  if (path === '/design-system') {
    return (
      <Suspense fallback={null}>
        <DesignSystemPage />
      </Suspense>
    );
  }
  return <LandingPage />;
}
