import { useState } from 'react';
import { sleep } from '@/lib/sleep';

export type SubmitState = 'idle' | 'loading' | 'success' | 'error';

/** Ciclo idle → loading → success|error simulado (sleep 900ms, sem backend). */
export function useSimulatedSubmit(validate: () => boolean) {
  const [state, setState] = useState<SubmitState>('idle');
  const submit = async () => {
    if (!validate()) { setState('error'); return; }
    setState('loading');
    await sleep(900);
    setState('success');
  };
  return { state, setState, submit };
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ADDRESS_RE = /^0x[a-fA-F0-9]{40}$/;
export const HANDLE_RE = /^[a-z0-9_]{3,16}$/;
