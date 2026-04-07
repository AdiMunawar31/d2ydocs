import { cn } from '@/lib/cn';

export interface ButtonVariantProps {
  variant?: 'filled' | 'outlined' | 'ghost' | 'soft' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'primary' | 'secondary' | 'error' | 'tertiary';
}

const baseClasses =
  'inline-flex items-center justify-center font-bold transition-all active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

const sizeMap: Record<string, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-1.5',
  lg: 'px-7 py-3.5 text-base rounded-xl gap-2',
  xl: 'px-9 py-4 text-lg rounded-2xl gap-2',
};

const variantColorMap: Record<string, Record<string, string>> = {
  filled: {
    primary: 'bg-primary text-on-primary shadow-md shadow-primary/20 hover:opacity-90',
    secondary: 'bg-secondary text-on-secondary shadow-md shadow-secondary/20 hover:opacity-90',
    error: 'bg-error text-on-error shadow-md shadow-error/20 hover:opacity-90',
    tertiary: 'bg-tertiary text-on-tertiary shadow-md shadow-tertiary/20 hover:opacity-90',
  },
  outlined: {
    primary: 'border-2 border-primary text-primary hover:bg-primary/5',
    secondary: 'border-2 border-secondary text-secondary hover:bg-secondary/5',
    error: 'border-2 border-error text-error hover:bg-error/5',
    tertiary: 'border-2 border-tertiary text-tertiary hover:bg-tertiary/5',
  },
  ghost: {
    primary: 'text-primary hover:bg-primary/8',
    secondary: 'text-secondary hover:bg-secondary/8',
    error: 'text-error hover:bg-error/8',
    tertiary: 'text-tertiary hover:bg-tertiary/8',
  },
  soft: {
    primary: 'bg-primary/10 text-primary hover:bg-primary/15',
    secondary: 'bg-secondary/10 text-secondary hover:bg-secondary/15',
    error: 'bg-error/10 text-error hover:bg-error/15',
    tertiary: 'bg-tertiary/10 text-tertiary hover:bg-tertiary/15',
  },
  link: {
    primary: 'text-primary underline-offset-4 hover:underline p-0',
    secondary: 'text-secondary underline-offset-4 hover:underline p-0',
    error: 'text-error underline-offset-4 hover:underline p-0',
    tertiary: 'text-tertiary underline-offset-4 hover:underline p-0',
  },
};

export function buttonVariants({ variant = 'filled', size = 'md', color = 'primary' }: ButtonVariantProps = {}): string {
  return cn(
    baseClasses,
    sizeMap[size],
    variantColorMap[variant]?.[color]
  );
}
