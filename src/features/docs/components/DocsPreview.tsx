import { useState } from 'react';
import { Eye, Code2 } from 'lucide-react';
import { PreviewBox } from '@/components/ui/shared/PreviewBox';
import { CodeBlock } from '@/components/ui/shared/CodeBlock';
import { cn } from '@/lib/cn';
import type { ReactNode } from 'react';

interface DocsPreviewProps {
  preview: ReactNode;
  code: string;
  language?: string;
  filename?: string;
}

export function DocsPreview({ preview, code, language = 'tsx', filename }: DocsPreviewProps) {
  const [view, setView] = useState<'preview' | 'code'>('preview');

  return (
    <div className="space-y-0 rounded-2xl border border-outline-variant/10 overflow-hidden bg-surface-container-lowest">
      {/* Toggle bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-surface-container-low/50 border-b border-outline-variant/10">
        <div className="flex items-center gap-1 bg-surface-container rounded-lg p-0.5">
          <button
            onClick={() => setView('preview')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all',
              view === 'preview'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            )}
          >
            <Eye size={13} />
            Preview
          </button>
          <button
            onClick={() => setView('code')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all',
              view === 'code'
                ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            )}
          >
            <Code2 size={13} />
            Code
          </button>
        </div>
      </div>

      {/* Content */}
      {view === 'preview' ? (
        <PreviewBox className="rounded-none border-none min-h-[240px]">
          {preview}
        </PreviewBox>
      ) : (
        <div className="p-4">
          <CodeBlock code={code} language={language} filename={filename} />
        </div>
      )}
    </div>
  );
}
