import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { Dialog } from '@/design-system/primitives';
import { walletModal } from '../content/site';
import { AssetArt } from '../mockups';

interface Ctx { open: () => void }
const WalletModalCtx = createContext<Ctx>({ open: () => {} });
export const useWalletModal = () => useContext(WalletModalCtx);

/** ConnectWalletModal global (montado uma vez). Interativo só visualmente: nenhuma lib web3. */
export function WalletModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open }), [open]);
  return (
    <WalletModalCtx.Provider value={value}>
      {children}
      <Dialog open={isOpen} onClose={close} title={walletModal.title.text} closeLabel={walletModal.close.text}>
        <ul className="flex flex-col">
          {walletModal.options.map((o, i) => (
            <li key={o.text}>
              <button
                type="button"
                onClick={close}
                className="flex min-h-14 w-full items-center gap-3 border-b border-line px-1 text-left transition-colors duration-[var(--dur-fast)] hover:bg-bg-subtle"
              >
                <span aria-hidden className="size-10 shrink-0 overflow-hidden rounded-field"><AssetArt seed={i} className="h-full w-full" /></span>
                <span className="flex-1 truncate text-body font-[var(--weight-title)]">{o.text}</span>
                <ChevronRight aria-hidden className="size-5 text-muted" />
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 line-clamp-2 text-label text-muted">{walletModal.legal.text}</p>
      </Dialog>
    </WalletModalCtx.Provider>
  );
}
