// ============================================
// Component Type Definitions
// ============================================

export type ThemeVariant =
  | 'standard'
  | 'neobrutalism'
  | 'glassmorphism'
  | 'minimal'
  | 'soft-ui'
  | 'material';

export type Framework = 'react' | 'vue' | 'angular';

export type ComponentCategory =
  | 'base-components'
  | 'components'
  | 'layouts'
  | 'patterns';

export interface ComponentProp {
  name: string;
  type: string;
  default?: string;
  required: boolean;
  description: string;
}

export interface ComponentVariant {
  name: string;
  label: string;
  description?: string;
}

export interface ComponentCodeExample {
  framework: Framework;
  code: string;
  language: string;
}

export interface ComponentMeta {
  id: string;
  name: string;
  slug: string;
  category: ComponentCategory;
  description: string;
  variants: ComponentVariant[];
  props: ComponentProp[];
  codeExamples: ComponentCodeExample[];
  dependencies?: string[];
  tags?: string[];
}
