import { useEffect, useState } from 'react';

type PersistedStore = {
  persist: { hasHydrated: () => boolean; onFinishHydration: (listener: () => void) => () => void };
};

// True once saved data is loaded. Gives up after a moment so a storage error cannot hang the splash screen.
export function useHydrated(stores: PersistedStore[]): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const check = () => {
      if (stores.every((s) => s.persist.hasHydrated())) setHydrated(true);
    };
    const unsubscribe = stores.map((s) => s.persist.onFinishHydration(check));
    check();
    const fallback = setTimeout(() => setHydrated(true), 2000);
    return () => {
      unsubscribe.forEach((u) => u());
      clearTimeout(fallback);
    };
  }, [stores]);

  return hydrated;
}
