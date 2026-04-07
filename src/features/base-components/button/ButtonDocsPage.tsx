import { getBaseComponent } from '@/config/base-components.config';
import { DocsTabs } from '@/features/docs/components/DocsTabs';
import { DocsPreview } from '@/features/docs/components/DocsPreview';
import { DocsPropsTable } from '@/features/docs/components/DocsPropsTable';
import { DocsCodeBlock } from '@/features/docs/components/DocsCodeBlock';
import { ButtonPreview } from './ButtonPreview';
import { Eye, Code2, Settings2 } from 'lucide-react';

export function ButtonDocsPage() {
  const meta = getBaseComponent('button');
  if (!meta) return <div>Component not found.</div>;

  return (
    <div className="space-y-12">
      {/* Page header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-lg bg-primary/8 text-primary text-[10px] font-black uppercase tracking-widest">
            Base Component
          </span>
          <span className="text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-widest">
            v2.0
          </span>
        </div>
        <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-on-surface">
          {meta.name}
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed max-w-2xl">
          {meta.description}
        </p>
        {meta.tags && (
          <div className="flex flex-wrap gap-2 pt-2">
            {meta.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-[10px] font-bold uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Main tabs */}
      <DocsTabs
        tabs={[
          {
            id: 'preview',
            label: 'Preview',
            icon: <Eye size={14} />,
            content: (
              <DocsPreview
                preview={<ButtonPreview />}
                code={meta.codeExamples.find((e) => e.framework === 'react')?.code || ''}
                filename="ButtonExample.tsx"
              />
            ),
          },
          {
            id: 'code',
            label: 'Code',
            icon: <Code2 size={14} />,
            content: <DocsCodeBlock examples={meta.codeExamples} />,
          },
          {
            id: 'props',
            label: 'API',
            icon: <Settings2 size={14} />,
            content: (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold mb-2 text-on-surface">Props</h3>
                  <p className="text-sm text-on-surface-variant mb-6">
                    All available properties for the {meta.name} component.
                  </p>
                </div>
                <DocsPropsTable props={meta.props} />
              </div>
            ),
          },
        ]}
      />

      {/* Variants detail */}
      <section className="space-y-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-on-surface">
          Variants
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {meta.variants.map((v) => (
            <div
              key={v.name}
              className="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/10 space-y-2"
            >
              <code className="text-xs font-mono font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-md">
                {v.name}
              </code>
              <p className="text-sm font-semibold text-on-surface">{v.label}</p>
              {v.description && (
                <p className="text-xs text-on-surface-variant">{v.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
