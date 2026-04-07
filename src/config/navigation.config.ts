import type { NavSection } from '@/types/docs';

export const navigationConfig: NavSection[] = [
  {
    id: 'home',
    label: 'Home',
    icon: 'home',
    items: [],
  },
  {
    id: 'base-components',
    label: 'Base Components',
    icon: 'box',
    items: [
      { id: 'button', label: 'Button', slug: '/docs/base-components/button' },
      { id: 'textfield', label: 'TextField', slug: '/docs/base-components/textfield' },
      { id: 'checkbox', label: 'Checkbox', slug: '/docs/base-components/checkbox' },
      { id: 'switch', label: 'Switch', slug: '/docs/base-components/switch' },
      { id: 'radio', label: 'Radio', slug: '/docs/base-components/radio' },
      { id: 'select', label: 'Select', slug: '/docs/base-components/select' },
      { id: 'toggle', label: 'Toggle', slug: '/docs/base-components/toggle' },
      { id: 'toast', label: 'Toast', slug: '/docs/base-components/toast' },
      { id: 'card', label: 'Card', slug: '/docs/base-components/card' },
      { id: 'modal', label: 'Modal', slug: '/docs/base-components/modal' },
      { id: 'tab', label: 'Tabs', slug: '/docs/base-components/tab' },
      { id: 'accordion', label: 'Accordion', slug: '/docs/base-components/accordion' },
    ],
  },
  {
    id: 'components',
    label: 'Components',
    icon: 'layers',
    items: [
      { id: 'navbar', label: 'Navbar', slug: '/docs/components/navbar' },
      { id: 'footer', label: 'Footer', slug: '/docs/components/footer' },
      { id: 'hero', label: 'Hero', slug: '/docs/components/hero' },
      { id: 'sidebar', label: 'Sidebar', slug: '/docs/components/sidebar' },
      { id: 'form', label: 'Forms', slug: '/docs/components/form' },
      { id: 'data-display', label: 'Data Display', slug: '/docs/components/data-display' },
    ],
  },
  {
    id: 'layouts',
    label: 'Layouts',
    icon: 'layout',
    items: [
      { id: 'dashboard', label: 'Dashboard', slug: '/docs/layouts/dashboard' },
      { id: 'auth', label: 'Auth', slug: '/docs/layouts/auth' },
      { id: 'marketing', label: 'Marketing', slug: '/docs/layouts/marketing' },
      { id: 'docs-layout', label: 'Docs', slug: '/docs/layouts/docs' },
    ],
  },
  {
    id: 'patterns',
    label: 'Patterns',
    icon: 'grid',
    items: [
      { id: 'pricing', label: 'Pricing', slug: '/docs/patterns/pricing' },
      { id: 'testimonials', label: 'Testimonials', slug: '/docs/patterns/testimonials' },
      { id: 'faq', label: 'FAQ', slug: '/docs/patterns/faq' },
      { id: 'stats', label: 'Stats', slug: '/docs/patterns/stats' },
    ],
  },
  {
    id: 'themes',
    label: 'Themes',
    icon: 'palette',
    items: [
      { id: 'theme-overview', label: 'Overview', slug: '/docs/themes' },
    ],
  },
];
