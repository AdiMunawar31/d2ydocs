import type { ThemeVariant } from '@/types';

/**
 * Theme-specific overrides for the Button component.
 * Applied on top of base variants.
 */
export const buttonThemeOverrides: Record<ThemeVariant, string> = {
  standard: '',
  neobrutalism: 'rounded-none border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none uppercase font-black',
  glassmorphism: 'backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl text-white hover:bg-white/30',
  minimal: 'rounded-md shadow-sm',
  'soft-ui': 'rounded-2xl shadow-[6px_6px_12px_#c5cde8,-6px_-6px_12px_#ffffff] border-none',
  material: 'rounded-xl shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]',
};
