import type { ComponentProp } from '@/types/component';

interface DocsPropsTableProps {
  props: ComponentProp[];
}

export function DocsPropsTable({ props }: DocsPropsTableProps) {
  if (props.length === 0) return null;

  return (
    <div className="overflow-x-auto rounded-2xl border border-outline-variant/10 bg-surface-container-lowest">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-outline-variant/10 bg-surface-container-low/50">
            <th className="text-left px-5 py-3.5 font-bold text-on-surface text-xs uppercase tracking-wider">Prop</th>
            <th className="text-left px-5 py-3.5 font-bold text-on-surface text-xs uppercase tracking-wider">Type</th>
            <th className="text-left px-5 py-3.5 font-bold text-on-surface text-xs uppercase tracking-wider">Default</th>
            <th className="text-left px-5 py-3.5 font-bold text-on-surface text-xs uppercase tracking-wider">Description</th>
          </tr>
        </thead>
        <tbody>
          {props.map((prop, i) => (
            <tr
              key={prop.name}
              className={i < props.length - 1 ? 'border-b border-outline-variant/5' : ''}
            >
              <td className="px-5 py-3.5">
                <code className="text-xs font-mono font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-md">
                  {prop.name}
                </code>
                {prop.required && (
                  <span className="ml-1.5 text-[10px] font-black text-error uppercase">req</span>
                )}
              </td>
              <td className="px-5 py-3.5">
                <code className="text-xs font-mono text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded-md">
                  {prop.type}
                </code>
              </td>
              <td className="px-5 py-3.5">
                {prop.default ? (
                  <code className="text-xs font-mono text-tertiary">{prop.default}</code>
                ) : (
                  <span className="text-xs text-outline">—</span>
                )}
              </td>
              <td className="px-5 py-3.5 text-on-surface-variant text-xs leading-relaxed max-w-xs">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
