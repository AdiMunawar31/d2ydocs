import { createContext, useContext, type ReactNode } from 'react';
import { navigationConfig } from '@/config';
import type { NavSection } from '@/types/docs';

interface DocsContextValue {
  navigation: NavSection[];
}

const DocsContext = createContext<DocsContextValue>({
  navigation: [],
});

export function useDocsContext() {
  return useContext(DocsContext);
}

interface DocsProviderProps {
  children: ReactNode;
}

export function DocsProvider({ children }: DocsProviderProps) {
  return (
    <DocsContext.Provider value={{ navigation: navigationConfig }}>
      {children}
    </DocsContext.Provider>
  );
}
