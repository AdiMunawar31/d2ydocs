import type { ReactNode } from 'react';

interface DocsContentProps {
  children: ReactNode;
}

export function DocsContent({ children }: DocsContentProps) {
  return (
    <main className="flex-1 min-w-0 max-w-4xl mx-auto px-6 lg:px-10 py-10">
      {children}
    </main>
  );
}
