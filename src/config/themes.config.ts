import type { ThemeConfig } from '@/types/theme';

export const themesConfig: ThemeConfig[] = [
  {
    id: 'standard',
    name: 'Standard Modern',
    description: 'Clean, professional look with tonal depth and ambient shadows.',
    tokens: {
      borderRadius: '0.5rem',
      shadow: '0 4px 24px rgba(40, 47, 63, 0.06)',
      borderWidth: '0px',
      borderColor: 'transparent',
    },
  },
  {
    id: 'neobrutalism',
    name: 'Neobrutalism',
    description: 'Bold, high-contrast design with hard shadows and thick borders.',
    tokens: {
      borderRadius: '0px',
      shadow: '4px 4px 0px 0px rgba(0, 0, 0, 1)',
      borderWidth: '2px',
      borderColor: '#000000',
    },
  },
  {
    id: 'glassmorphism',
    name: 'Glassmorphism',
    description: 'Frosted glass effect with translucent surfaces and blur.',
    tokens: {
      borderRadius: '1rem',
      shadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
      borderWidth: '1.5px',
      borderColor: 'rgba(255, 255, 255, 0.4)',
      backdropBlur: '12px',
      background: 'rgba(255, 255, 255, 0.15)',
    },
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Stripped-down, content-first design with subtle accents.',
    tokens: {
      borderRadius: '0.25rem',
      shadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
      borderWidth: '1px',
      borderColor: 'rgba(0, 0, 0, 0.06)',
    },
  },
  {
    id: 'soft-ui',
    name: 'Soft UI',
    description: 'Neumorphic design with soft inset and outset shadows.',
    tokens: {
      borderRadius: '1rem',
      shadow: '6px 6px 12px #c5cde8, -6px -6px 12px #ffffff',
      borderWidth: '0px',
      borderColor: 'transparent',
    },
  },
  {
    id: 'material',
    name: 'Material',
    description: 'Google Material Design 3 inspired tokens and elevation.',
    tokens: {
      borderRadius: '0.75rem',
      shadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
      borderWidth: '0px',
      borderColor: 'transparent',
    },
  },
];

export function getTheme(id: string): ThemeConfig | undefined {
  return themesConfig.find((t) => t.id === id);
}
