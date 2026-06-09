import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { CurrencyCode } from '../types';
import { getPreferences, setPreferences } from '../utils/storage';

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'USD',
  setCurrency: () => {},
});

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => getPreferences().currency);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setPreferences({ currency: code });
    setCurrencyState(code);
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
