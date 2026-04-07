import { getComposedComponent } from '@/config/components.config';
import { DocsCodeBlock } from '@/features/docs/components/DocsCodeBlock';
import { Layers } from 'lucide-react';

interface GenericComposedPageProps {
  slug: string;
}

export function GenericComposedPage({ slug }: GenericComposedPageProps) {
  const meta = getComposedComponent(slug);
  if (!meta) {
    return <div className="text-center py-20 text-on-surface-variant">Component not found.</div>;
  }

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-lg bg-secondary/8 text-secondary text-[10px] font-black uppercase tracking-widest">
            Composed Component
          </span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface">
          {meta.name}
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl">
          {meta.description}
        </p>
      </div>

      {/* Dependencies */}
      {meta.dependencies && meta.dependencies.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">
            Composed from
          </h3>
          <div className="flex flex-wrap gap-2">
            {meta.dependencies.map((dep) => (
              <span
                key={dep}
                className="px-3 py-1.5 rounded-xl bg-primary-container/20 text-primary text-xs font-bold border border-primary/10"
              >
                {dep}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Preview placeholder */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/10 p-16 flex flex-col items-center justify-center gap-4 min-h-[280px]">
        <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center">
          <Layers className="text-secondary" size={28} />
        </div>
        <p className="text-sm font-semibold text-on-surface">{meta.name} Preview</p>
        <p className="text-xs text-on-surface-variant max-w-sm text-center">
          Live preview coming soon. See code examples below.
        </p>
      </div>

      {/* Code */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">Code</h2>
        <DocsCodeBlock examples={meta.codeExamples} />
      </section>
    </div>
  );
}
