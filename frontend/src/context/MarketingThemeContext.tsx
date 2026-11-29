import { createContext, useContext } from 'react';

export type MarketingTheme = 'light' | 'dark';

interface MarketingThemeContextValue {
  theme: MarketingTheme;
  toggleTheme: () => void;
}

export const MarketingThemeContext = createContext<MarketingThemeContextValue>({
  theme: 'light',
  toggleTheme: () => {},
});

export function useMarketingTheme() {
  return useContext(MarketingThemeContext);
}
