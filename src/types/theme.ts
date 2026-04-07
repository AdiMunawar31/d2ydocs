// ============================================
// Theme Type Definitions
// ============================================

import type { ThemeVariant } from './component';

export interface ThemeConfig {
  id: ThemeVariant;
  name: string;
  description: string;
  preview?: string;
  tokens: ThemeTokens;
}

export interface ThemeTokens {
  borderRadius: string;
  shadow: string;
  borderWidth: string;
  borderColor: string;
  backdropBlur?: string;
  background?: string;
}

export interface ThemeState {
  activeTheme: ThemeVariant;
  availableThemes: ThemeConfig[];
}
