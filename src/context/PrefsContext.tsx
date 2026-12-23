import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'hi';
export type MasaSystem = 'purnimanta' | 'amanta';
export interface Prefs {
  lang: Lang;
  hour12: boolean;
  masaSystem: MasaSystem;
  region: string;
}
const DEFAULTS: Prefs = { lang: 'en', hour12: true, masaSystem: 'purnimanta', region: 'north' };

const Ctx = createContext<(Prefs & { setPrefs: (p: Partial<Prefs>) => void }) | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [prefs, set] = useState<Prefs>(() => {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem('kaal-prefs') ?? '{}') };
    } catch {
      return DEFAULTS;
    }
  });
  const setPrefs = (p: Partial<Prefs>) =>
    set((cur) => {
      const next = { ...cur, ...p };
      try { localStorage.setItem('kaal-prefs', JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  return <Ctx value={{ ...prefs, setPrefs }}>{children}</Ctx>;
}

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePrefs must be used within PrefsProvider');
  return c;
}
