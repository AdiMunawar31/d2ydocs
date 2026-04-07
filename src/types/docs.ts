// ============================================
// Documentation Type Definitions
// ============================================

export interface NavItem {
  id: string;
  label: string;
  slug: string;
  icon?: string;
  children?: NavItem[];
}

export interface NavSection {
  id: string;
  label: string;
  icon?: string;
  items: NavItem[];
}

export interface DocsPage {
  id: string;
  title: string;
  description: string;
  category: string;
  slug: string;
  lastUpdated?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export type DocsSidebarState = 'expanded' | 'collapsed';
