import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface DocsTab {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
}

interface DocsTabsProps {
  tabs: DocsTab[];
  defaultTab?: string;
}

export function DocsTabs({ tabs, defaultTab }: DocsTabsProps) {
  const [active, setActive] = useState(defaultTab || tabs[0]?.id || '');

  const activeTab = tabs.find((t) => t.id === active);

  return (
    <div className="space-y-0">
      <div className="flex items-center gap-1 border-b border-outline-variant/15 px-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-3 text-sm font-semibold transition-all relative',
              active === tab.id
                ? 'text-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            )}
          >
            {tab.icon}
            {tab.label}
            {active === tab.id && (
              <div className="absolute bottom-0 left-2 right-2 h-[2px] bg-primary rounded-full" />
            )}
          </button>
        ))}
      </div>
      <div className="pt-6">{activeTab?.content}</div>
    </div>
  );
}
