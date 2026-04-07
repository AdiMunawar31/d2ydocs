import { useEffect, type ReactNode } from 'react';
import { useAppSelector } from '@/store';

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const activeTheme = useAppSelector((s) => s.themes.current);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
  }, [activeTheme]);

  return <>{children}</>;
}
