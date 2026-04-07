import type { ComponentMeta } from '@/types/component';

export const composedComponentsRegistry: ComponentMeta[] = [
  {
    id: 'navbar',
    name: 'Navbar',
    slug: 'navbar',
    category: 'components',
    description: 'Responsive navigation bar composed from Button, Toggle, and Dropdown primitives.',
    variants: [{ name: 'default', label: 'Default' }, { name: 'centered', label: 'Centered' }, { name: 'minimal', label: 'Minimal' }],
    props: [
      { name: 'brand', type: '{ name: string; logo?: ReactNode }', required: true, description: 'Brand identity.' },
      { name: 'links', type: '{ label: string; href: string }[]', required: true, description: 'Navigation links.' },
      { name: 'actions', type: 'ReactNode', required: false, description: 'Right-side actions.' },
    ],
    codeExamples: [
      { framework: 'react', language: 'tsx', code: `<Navbar brand={{ name: 'Prism' }} links={[{ label: 'Docs', href: '/docs' }]} />` },
      { framework: 'vue', language: 'vue', code: `<PfNavbar :brand="brand" :links="links" />` },
      { framework: 'angular', language: 'html', code: `<pf-navbar [brand]="brand" [links]="links"></pf-navbar>` },
    ],
    dependencies: ['button', 'toggle'],
    tags: ['navigation', 'composed'],
  },
  {
    id: 'footer',
    name: 'Footer',
    slug: 'footer',
    category: 'components',
    description: 'Site footer with column layout, social links, and newsletter form.',
    variants: [{ name: 'default', label: 'Default' }, { name: 'minimal', label: 'Minimal' }],
    props: [],
    codeExamples: [
      { framework: 'react', language: 'tsx', code: `<Footer columns={columns} />` },
      { framework: 'vue', language: 'vue', code: `<PfFooter :columns="columns" />` },
      { framework: 'angular', language: 'html', code: `<pf-footer [columns]="columns"></pf-footer>` },
    ],
    dependencies: ['button', 'textfield'],
    tags: ['navigation', 'composed'],
  },
  {
    id: 'hero',
    name: 'Hero',
    slug: 'hero',
    category: 'components',
    description: 'Hero section with headline, description, CTA buttons, and media.',
    variants: [{ name: 'centered', label: 'Centered' }, { name: 'split', label: 'Split' }, { name: 'background', label: 'Background Image' }],
    props: [],
    codeExamples: [
      { framework: 'react', language: 'tsx', code: `<Hero title="Build faster" subtitle="Ship today" />` },
      { framework: 'vue', language: 'vue', code: `<PfHero title="Build faster" subtitle="Ship today" />` },
      { framework: 'angular', language: 'html', code: `<pf-hero title="Build faster" subtitle="Ship today"></pf-hero>` },
    ],
    dependencies: ['button'],
    tags: ['marketing', 'composed'],
  },
  {
    id: 'sidebar',
    name: 'Sidebar',
    slug: 'sidebar',
    category: 'components',
    description: 'Collapsible sidebar navigation with sections and nested items.',
    variants: [{ name: 'default', label: 'Default' }, { name: 'mini', label: 'Mini' }],
    props: [],
    codeExamples: [
      { framework: 'react', language: 'tsx', code: `<Sidebar sections={sections} />` },
      { framework: 'vue', language: 'vue', code: `<PfSidebar :sections="sections" />` },
      { framework: 'angular', language: 'html', code: `<pf-sidebar [sections]="sections"></pf-sidebar>` },
    ],
    dependencies: ['button', 'toggle', 'accordion'],
    tags: ['navigation', 'composed'],
  },
  {
    id: 'form',
    name: 'Forms',
    slug: 'form',
    category: 'components',
    description: 'Form layouts with validation, grouping, and submission handling.',
    variants: [{ name: 'stacked', label: 'Stacked' }, { name: 'inline', label: 'Inline' }, { name: 'multi-step', label: 'Multi-step' }],
    props: [],
    codeExamples: [
      { framework: 'react', language: 'tsx', code: `<Form onSubmit={handleSubmit}>\n  <TextField label="Name" />\n  <Button type="submit">Submit</Button>\n</Form>` },
      { framework: 'vue', language: 'vue', code: `<PfForm @submit="handleSubmit">\n  <PfTextField label="Name" />\n  <PfButton type="submit">Submit</PfButton>\n</PfForm>` },
      { framework: 'angular', language: 'html', code: `<pf-form (submit)="handleSubmit()">\n  <pf-textfield label="Name"></pf-textfield>\n  <button pf-button type="submit">Submit</button>\n</pf-form>` },
    ],
    dependencies: ['button', 'textfield', 'checkbox', 'radio', 'select'],
    tags: ['form', 'composed'],
  },
  {
    id: 'data-display',
    name: 'Data Display',
    slug: 'data-display',
    category: 'components',
    description: 'Data table and list display components.',
    variants: [{ name: 'table', label: 'Table' }, { name: 'list', label: 'List' }],
    props: [],
    codeExamples: [
      { framework: 'react', language: 'tsx', code: `<DataTable columns={columns} data={data} />` },
      { framework: 'vue', language: 'vue', code: `<PfDataTable :columns="columns" :data="data" />` },
      { framework: 'angular', language: 'html', code: `<pf-data-table [columns]="columns" [data]="data"></pf-data-table>` },
    ],
    dependencies: ['card', 'button'],
    tags: ['data', 'composed'],
  },
];

export function getComposedComponent(slug: string): ComponentMeta | undefined {
  return composedComponentsRegistry.find((c) => c.slug === slug);
}
