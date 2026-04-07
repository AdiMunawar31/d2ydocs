import { themesConfig } from '@/config/themes.config';
import type { ThemeVariant } from '@/types';

interface ThemeFilterProps {
  selected: ThemeVariant[];
  onChange: (selected: ThemeVariant[]) => void;
}

export function ThemeFilter({ selected, onChange }: ThemeFilterProps) {
  const toggle = (id: ThemeVariant) => {
    if (selected.includes(id)) {
      onChange(selected.filter((s) => s !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {themesConfig.map((theme) => (
        <button
          key={theme.id}
          onClick={() => toggle(theme.id)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
            selected.includes(theme.id)
              ? 'bg-primary-container text-on-primary-container border-primary/20'
              : 'bg-surface-container text-on-surface-variant border-transparent hover:border-outline-variant/20'
          }`}
        >
          {theme.name}
        </button>
      ))}
    </div>
  );
}
