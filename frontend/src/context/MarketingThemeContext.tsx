import { createContext, useContext } from 'react';

export type MarketingTheme = 'chalkboard' | 'light' | 'dark';

interface MarketingThemeContextValue {
  theme: MarketingTheme;
  toggleTheme: () => void;
}

export const MarketingThemeContext = createContext<MarketingThemeContextValue>({
  theme: 'chalkboard',
  toggleTheme: () => {},
});

export function useMarketingTheme() {
  return useContext(MarketingThemeContext);
}
