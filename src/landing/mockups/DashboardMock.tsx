import { Bell, Home, LayoutGrid, Search, Settings, Wallet } from 'lucide-react';
import { G } from './geometry';
import { ActivityFeed, PortfolioBarChart, WalletCard } from './finance';

/** Composição só de mockups: sidebar 64, header, WalletCard + Portfolio + Activity. */
export function DashboardMock() {
  const { w, h, sidebar } = G.dashboard;
  return (
    <div className="flex bg-bg" style={{ width: w, height: h }}>
      <aside className="flex flex-col items-center gap-4 border-r border-line py-4" style={{ width: sidebar }}>
        <span className="flex size-9 items-center justify-center rounded-field bg-action text-on-action"><Wallet className="size-4" /></span>
        {[Home, LayoutGrid, Bell, Settings].map((I, i) => (
          <span key={i} className={i === 0 ? 'flex size-9 items-center justify-center rounded-field bg-action-soft text-action' : 'flex size-9 items-center justify-center text-muted'}>
            <I className="size-4" />
          </span>
        ))}
      </aside>
      <div className="flex-1 p-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-title">Overview</p>
          <span className="flex h-8 w-48 items-center gap-2 rounded-pill bg-field px-3 text-label text-muted"><Search className="size-3.5" />Search</span>
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: `${G.wallet.w}px 1fr` }}>
          <WalletCard />
          <PortfolioBarChart className="w-full [&_svg]:h-16" style={{ height: G.wallet.h }} />
          <ActivityFeed className="col-span-2 h-auto w-full" rows={2} />
        </div>
      </div>
    </div>
  );
}
