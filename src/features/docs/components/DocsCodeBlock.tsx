import { useAppSelector, useAppDispatch } from '@/store';
import { setActiveFramework } from '@/features/docs/store/docs.slice';
import { selectActiveFramework } from '@/features/docs/store/docs.selectors';
import { CodeBlock } from '@/components/ui/shared/CodeBlock';
import { VariantSwitcher } from '@/components/ui/shared/VariantSwitcher';
import type { ComponentCodeExample, Framework } from '@/types';

interface DocsCodeBlockProps {
  examples: ComponentCodeExample[];
}

const frameworkOptions = [
  { label: 'React', value: 'react' },
  { label: 'Vue', value: 'vue' },
  { label: 'Angular', value: 'angular' },
];

export function DocsCodeBlock({ examples }: DocsCodeBlockProps) {
  const dispatch = useAppDispatch();
  const activeFramework = useAppSelector(selectActiveFramework);

  const activeExample = examples.find((e) => e.framework === activeFramework) || examples[0];

  return (
    <div className="space-y-4">
      <VariantSwitcher
        options={frameworkOptions}
        activeValue={activeFramework}
        onChange={(v) => dispatch(setActiveFramework(v as Framework))}
      />
      {activeExample && (
        <CodeBlock
          code={activeExample.code}
          language={activeExample.language}
          filename={`Example.${activeExample.language}`}
        />
      )}
    </div>
  );
}
