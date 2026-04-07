import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface PreviewBoxProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
}

export function PreviewBox({ children, className, padding = 'lg' }: PreviewBoxProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-8',
    lg: 'p-12',
  };

  return (
    <div
      className={cn(
        'bg-surface-container-low rounded-2xl border border-outline-variant/10',
        'flex items-center justify-center min-h-[200px]',
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
