import { Construction } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  category: string;
}

export function PlaceholderPage({ title, category }: PlaceholderPageProps) {
  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <span className="px-2.5 py-1 rounded-lg bg-tertiary/8 text-tertiary text-[10px] font-black uppercase tracking-widest">
          {category}
        </span>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface">
          {title}
        </h1>
      </div>

      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/10 p-16 flex flex-col items-center justify-center gap-4 min-h-[400px]">
        <div className="w-20 h-20 rounded-3xl bg-tertiary/10 flex items-center justify-center">
          <Construction className="text-tertiary" size={36} />
        </div>
        <p className="text-lg font-bold text-on-surface">Coming Soon</p>
        <p className="text-sm text-on-surface-variant max-w-md text-center leading-relaxed">
          This {category.toLowerCase()} documentation is currently being built. Check back soon for live previews, code examples, and full API documentation.
        </p>
      </div>
    </div>
  );
}
