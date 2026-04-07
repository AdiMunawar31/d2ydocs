import { useAppDispatch, useAppSelector } from '@/store';
import { setTheme } from '@/features/themes/store/themes.slice';
import { themesConfig } from '@/config/themes.config';
import { cn } from '@/lib/cn';
import type { ThemeVariant } from '@/types';

export function ThemeSwitcher() {
  const dispatch = useAppDispatch();
  const current = useAppSelector((s) => s.themes.current);

  return (
    <div className="flex flex-wrap gap-2">
      {themesConfig.map((theme) => (
        <button
          key={theme.id}
          onClick={() => dispatch(setTheme(theme.id))}
          className={cn(
            'px-4 py-2 rounded-xl text-xs font-bold transition-all',
            current === theme.id
              ? 'bg-primary text-on-primary shadow-md shadow-primary/20'
              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
          )}
        >
          {theme.name}
        </button>
      ))}
    </div>
  );
}
