import { getBaseComponent } from '@/config/base-components.config';
import { DocsPropsTable } from '@/features/docs/components/DocsPropsTable';
import { DocsCodeBlock } from '@/features/docs/components/DocsCodeBlock';
import { Box } from 'lucide-react';

interface GenericComponentPageProps {
  slug: string;
}

export function GenericComponentPage({ slug }: GenericComponentPageProps) {
  const meta = getBaseComponent(slug);
  if (!meta) {
    return (
      <div className="text-center py-20 text-on-surface-variant">
        Component not found.
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-lg bg-primary/8 text-primary text-[10px] font-black uppercase tracking-widest">
            Base Component
          </span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface">
          {meta.name}
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl">
          {meta.description}
        </p>
      </div>

      {/* Preview placeholder */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/10 p-16 flex flex-col items-center justify-center gap-4 min-h-[280px]">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Box className="text-primary" size={28} />
        </div>
        <p className="text-sm font-semibold text-on-surface">{meta.name} Preview</p>
        <p className="text-xs text-on-surface-variant max-w-sm text-center">
          Live preview will be available when this component is fully implemented. Use the code examples below to get started.
        </p>
      </div>

      {/* Variants */}
      {meta.variants.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">Variants</h2>
          <div className="flex flex-wrap gap-2">
            {meta.variants.map((v) => (
              <span
                key={v.name}
                className="px-3 py-1.5 rounded-xl bg-surface-container text-on-surface-variant text-xs font-bold"
              >
                {v.label}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Code */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">Code</h2>
        <DocsCodeBlock examples={meta.codeExamples} />
      </section>

      {/* Props table */}
      {meta.props.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">API Reference</h2>
          <DocsPropsTable props={meta.props} />
        </section>
      )}
    </div>
  );
}
