import { cn } from '@/lib/cn';

interface VariantSwitcherProps {
  options: { label: string; value: string }[];
  activeValue: string;
  onChange: (value: string) => void;
}

export function VariantSwitcher({ options, activeValue, onChange }: VariantSwitcherProps) {
  return (
    <div className="inline-flex items-center bg-surface-container rounded-xl p-1 gap-0.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={cn(
            'px-4 py-2 rounded-lg text-xs font-bold transition-all',
            activeValue === opt.value
              ? 'bg-surface-container-lowest text-on-surface shadow-sm'
              : 'text-on-surface-variant hover:text-on-surface'
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
