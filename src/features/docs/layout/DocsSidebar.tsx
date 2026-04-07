import { useLocation, Link } from 'react-router-dom';
import {
  Home, Box, Layers, Layout, Grid3X3, Palette,
  ChevronDown, ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { useDocsContext } from '@/app/providers/docs.provider';
import { cn } from '@/lib/cn';
import type { NavSection } from '@/types/docs';

const iconMap: Record<string, React.ReactNode> = {
  home: <Home size={16} />,
  box: <Box size={16} />,
  layers: <Layers size={16} />,
  layout: <Layout size={16} />,
  grid: <Grid3X3 size={16} />,
  palette: <Palette size={16} />,
};

export function DocsSidebar() {
  const { navigation } = useDocsContext();
  const location = useLocation();

  return (
    <aside className="w-[260px] h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto border-r border-outline-variant/10 bg-surface-container-lowest py-6 px-4 flex-shrink-0 hidden lg:block">
      {/* Brand home link */}
      <Link
        to="/"
        className={cn(
          'flex items-center gap-3 px-3 py-2.5 rounded-xl mb-4 transition-all',
          location.pathname === '/'
            ? 'bg-primary/5 text-primary'
            : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
        )}
      >
        <Home size={16} />
        <span className="text-sm font-bold">Home</span>
      </Link>

      {/* Navigation sections */}
      <nav className="space-y-1">
        {navigation
          .filter((s) => s.id !== 'home')
          .map((section) => (
            <SidebarSection
              key={section.id}
              section={section}
              currentPath={location.pathname}
            />
          ))}
      </nav>
    </aside>
  );
}

function SidebarSection({ section, currentPath }: { section: NavSection; currentPath: string }) {
  const hasActiveChild = section.items.some((item) => currentPath === item.slug);
  const [open, setOpen] = useState(hasActiveChild || true);

  if (section.items.length === 0) return null;

  return (
    <div className="mb-2">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-3 py-2 text-xs font-black uppercase tracking-widest text-on-surface-variant/70 hover:text-on-surface transition-colors"
      >
        <div className="flex items-center gap-2">
          {iconMap[section.icon || ''] || null}
          {section.label}
        </div>
        {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
      </button>

      {open && (
        <div className="ml-2 space-y-0.5 mt-1">
          {section.items.map((item) => {
            const isActive = currentPath === item.slug;
            return (
              <Link
                key={item.id}
                to={item.slug}
                className={cn(
                  'block px-3 py-2 rounded-lg text-sm font-medium transition-all',
                  isActive
                    ? 'bg-primary/8 text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
