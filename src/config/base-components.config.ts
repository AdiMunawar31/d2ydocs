import type { ComponentMeta } from "@/types/component";

/**
 * Registry of all base (primitive) components.
 * Adding an entry here auto-registers the component in
 * the sidebar, routing, and docs system.
 */
export const baseComponentsRegistry: ComponentMeta[] = [
  {
    id: "button",
    name: "Button",
    slug: "button",
    category: "base-components",
    description:
      "A versatile button component with multiple variants, sizes, and states. Supports icons, loading states, and all theme modes.",
    variants: [
      { name: "filled", label: "Filled" },
      { name: "outlined", label: "Outlined" },
      { name: "ghost", label: "Ghost" },
      { name: "soft", label: "Soft" },
      { name: "link", label: "Link" },
    ],
    props: [
      {
        name: "variant",
        type: "'filled' | 'outlined' | 'ghost' | 'soft' | 'link'",
        default: "'filled'",
        required: false,
        description: "Visual style variant of the button.",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        required: false,
        description: "Size of the button.",
      },
      {
        name: "color",
        type: "'primary' | 'secondary' | 'error' | 'tertiary'",
        default: "'primary'",
        required: false,
        description: "Color scheme of the button.",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        required: false,
        description: "Whether the button is disabled.",
      },
      {
        name: "loading",
        type: "boolean",
        default: "false",
        required: false,
        description: "Show a loading spinner inside the button.",
      },
      {
        name: "leftIcon",
        type: "ReactNode",
        required: false,
        description: "Icon element rendered before the label.",
      },
      {
        name: "rightIcon",
        type: "ReactNode",
        required: false,
        description: "Icon element rendered after the label.",
      },
      {
        name: "fullWidth",
        type: "boolean",
        default: "false",
        required: false,
        description: "Whether the button stretches to full container width.",
      },
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Button label / content.",
      },
      {
        name: "onClick",
        type: "() => void",
        required: false,
        description: "Click handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `import { Button } from '@d2ydocs/ui';

export default function Example() {
  return (
    <div className="flex gap-4">
      <Button variant="filled">Primary</Button>
      <Button variant="outlined">Outlined</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<template>
  <div class="flex gap-4">
    <PfButton variant="filled">Primary</PfButton>
    <PfButton variant="outlined">Outlined</PfButton>
    <PfButton variant="ghost">Ghost</PfButton>
    <PfButton variant="soft">Soft</PfButton>
    <PfButton variant="link">Link</PfButton>
  </div>
</template>

<script setup>
import { PfButton } from '@d2ydocs/vue';
</script>`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<div class="flex gap-4">
  <button pf-button variant="filled">Primary</button>
  <button pf-button variant="outlined">Outlined</button>
  <button pf-button variant="ghost">Ghost</button>
  <button pf-button variant="soft">Soft</button>
  <button pf-button variant="link">Link</button>
</div>`,
      },
    ],
    tags: ["interactive", "action", "form"],
  },
  {
    id: "textfield",
    name: "TextField",
    slug: "textfield",
    category: "base-components",
    description:
      "Text input field with label, helper text, validation states, and icon support.",
    variants: [
      { name: "outlined", label: "Outlined" },
      { name: "filled", label: "Filled" },
      { name: "underlined", label: "Underlined" },
    ],
    props: [
      {
        name: "label",
        type: "string",
        required: false,
        description: "Label text above the input.",
      },
      {
        name: "placeholder",
        type: "string",
        required: false,
        description: "Placeholder text.",
      },
      {
        name: "helperText",
        type: "string",
        required: false,
        description: "Helper text below the input.",
      },
      {
        name: "error",
        type: "string",
        required: false,
        description: "Error message (activates error state).",
      },
      {
        name: "disabled",
        type: "boolean",
        default: "false",
        required: false,
        description: "Disables the input.",
      },
      {
        name: "value",
        type: "string",
        required: false,
        description: "Controlled value.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        required: false,
        description: "Change handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `import { TextField } from '@d2ydocs/ui';

export default function Example() {
  return (
    <TextField
      label="Email"
      placeholder="you@example.com"
      helperText="We'll never share your email."
    />
  );
}`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<template>\n  <PfTextField label="Email" placeholder="you@example.com" />\n</template>`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-textfield label="Email" placeholder="you@example.com"></pf-textfield>`,
      },
    ],
    tags: ["input", "form"],
  },
  {
    id: "checkbox",
    name: "Checkbox",
    slug: "checkbox",
    category: "base-components",
    description:
      "Checkbox input with label, indeterminate state, and group support.",
    variants: [
      { name: "default", label: "Default" },
      { name: "card", label: "Card" },
    ],
    props: [
      {
        name: "checked",
        type: "boolean",
        required: false,
        description: "Controlled checked state.",
      },
      {
        name: "label",
        type: "string",
        required: false,
        description: "Label text.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        default: "false",
        required: false,
        description: "Indeterminate state.",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        required: false,
        description: "Change handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Checkbox label="Accept terms" />`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfCheckbox label="Accept terms" />`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-checkbox label="Accept terms"></pf-checkbox>`,
      },
    ],
    tags: ["input", "form", "selection"],
  },
  {
    id: "switch",
    name: "Switch",
    slug: "switch",
    category: "base-components",
    description: "Toggle switch for binary on/off states.",
    variants: [
      { name: "default", label: "Default" },
      { name: "labeled", label: "With Label" },
    ],
    props: [
      {
        name: "checked",
        type: "boolean",
        required: false,
        description: "Controlled state.",
      },
      {
        name: "label",
        type: "string",
        required: false,
        description: "Label text.",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        required: false,
        description: "Change handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Switch label="Dark mode" />`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfSwitch label="Dark mode" />`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-switch label="Dark mode"></pf-switch>`,
      },
    ],
    tags: ["input", "toggle"],
  },
  {
    id: "radio",
    name: "Radio",
    slug: "radio",
    category: "base-components",
    description: "Radio button group for single-selection inputs.",
    variants: [
      { name: "default", label: "Default" },
      { name: "card", label: "Card" },
    ],
    props: [
      {
        name: "options",
        type: "{ label: string; value: string }[]",
        required: true,
        description: "Radio options.",
      },
      {
        name: "value",
        type: "string",
        required: false,
        description: "Selected value.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        required: false,
        description: "Change handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<RadioGroup options={[{ label: 'Small', value: 'sm' }, { label: 'Medium', value: 'md' }]} />`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfRadioGroup :options="options" />`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-radio-group [options]="options"></pf-radio-group>`,
      },
    ],
    tags: ["input", "form", "selection"],
  },
  {
    id: "select",
    name: "Select",
    slug: "select",
    category: "base-components",
    description:
      "Dropdown select component with search, multi-select, and custom rendering.",
    variants: [
      { name: "default", label: "Default" },
      { name: "searchable", label: "Searchable" },
      { name: "multi", label: "Multi Select" },
    ],
    props: [
      {
        name: "options",
        type: "{ label: string; value: string }[]",
        required: true,
        description: "Select options.",
      },
      {
        name: "value",
        type: "string | string[]",
        required: false,
        description: "Selected value(s).",
      },
      {
        name: "placeholder",
        type: "string",
        required: false,
        description: "Placeholder text.",
      },
      {
        name: "onChange",
        type: "(value: string | string[]) => void",
        required: false,
        description: "Change handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Select options={[{ label: 'React', value: 'react' }]} placeholder="Choose framework" />`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfSelect :options="options" placeholder="Choose framework" />`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-select [options]="options" placeholder="Choose framework"></pf-select>`,
      },
    ],
    tags: ["input", "form", "selection"],
  },
  {
    id: "toggle",
    name: "Toggle",
    slug: "toggle",
    category: "base-components",
    description: "Segmented toggle button group for switching between options.",
    variants: [
      { name: "default", label: "Default" },
      { name: "pill", label: "Pill" },
    ],
    props: [
      {
        name: "options",
        type: "{ label: string; value: string }[]",
        required: true,
        description: "Toggle options.",
      },
      {
        name: "value",
        type: "string",
        required: false,
        description: "Active value.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        required: false,
        description: "Change handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Toggle options={[{ label: 'Grid', value: 'grid' }, { label: 'List', value: 'list' }]} />`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfToggle :options="options" />`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-toggle [options]="options"></pf-toggle>`,
      },
    ],
    tags: ["input", "selection"],
  },
  {
    id: "toast",
    name: "Toast",
    slug: "toast",
    category: "base-components",
    description:
      "Notification toast with auto-dismiss, stacking, and action support.",
    variants: [
      { name: "info", label: "Info" },
      { name: "success", label: "Success" },
      { name: "warning", label: "Warning" },
      { name: "error", label: "Error" },
    ],
    props: [
      {
        name: "title",
        type: "string",
        required: true,
        description: "Toast title.",
      },
      {
        name: "message",
        type: "string",
        required: false,
        description: "Toast body.",
      },
      {
        name: "variant",
        type: "'info' | 'success' | 'warning' | 'error'",
        default: "'info'",
        required: false,
        description: "Toast variant.",
      },
      {
        name: "duration",
        type: "number",
        default: "5000",
        required: false,
        description: "Auto-dismiss duration in ms.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `toast.show({ title: 'Saved!', variant: 'success' });`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `useToast().show({ title: 'Saved!', variant: 'success' });`,
      },
      {
        framework: "angular",
        language: "html",
        code: `this.toastService.show({ title: 'Saved!', variant: 'success' });`,
      },
    ],
    tags: ["feedback", "notification"],
  },
  {
    id: "card",
    name: "Card",
    slug: "card",
    category: "base-components",
    description:
      "Flexible card container with header, body, footer slots and elevation control.",
    variants: [
      { name: "elevated", label: "Elevated" },
      { name: "outlined", label: "Outlined" },
      { name: "filled", label: "Filled" },
    ],
    props: [
      {
        name: "variant",
        type: "'elevated' | 'outlined' | 'filled'",
        default: "'elevated'",
        required: false,
        description: "Card style variant.",
      },
      {
        name: "padding",
        type: "'sm' | 'md' | 'lg'",
        default: "'md'",
        required: false,
        description: "Internal padding.",
      },
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Card content.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Card variant="elevated">\n  <CardHeader>Title</CardHeader>\n  <CardBody>Content</CardBody>\n</Card>`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfCard variant="elevated">\n  <template #header>Title</template>\n  Content\n</PfCard>`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-card variant="elevated">\n  <pf-card-header>Title</pf-card-header>\n  Content\n</pf-card>`,
      },
    ],
    tags: ["container", "layout"],
  },
  {
    id: "modal",
    name: "Modal",
    slug: "modal",
    category: "base-components",
    description: "Overlay dialog with backdrop, focus trapping, and animation.",
    variants: [
      { name: "default", label: "Default" },
      { name: "fullscreen", label: "Fullscreen" },
      { name: "drawer", label: "Drawer" },
    ],
    props: [
      {
        name: "open",
        type: "boolean",
        required: true,
        description: "Controls visibility.",
      },
      {
        name: "onClose",
        type: "() => void",
        required: true,
        description: "Close callback.",
      },
      {
        name: "title",
        type: "string",
        required: false,
        description: "Modal title.",
      },
      {
        name: "size",
        type: "'sm' | 'md' | 'lg' | 'xl'",
        default: "'md'",
        required: false,
        description: "Modal width.",
      },
      {
        name: "children",
        type: "ReactNode",
        required: true,
        description: "Modal content.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Modal open={isOpen} onClose={() => setOpen(false)} title="Confirm">\n  Are you sure?\n</Modal>`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfModal :open="isOpen" @close="isOpen = false" title="Confirm">\n  Are you sure?\n</PfModal>`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-modal [open]="isOpen" (close)="isOpen = false" title="Confirm">\n  Are you sure?\n</pf-modal>`,
      },
    ],
    tags: ["overlay", "dialog"],
  },
  {
    id: "tab",
    name: "Tabs",
    slug: "tab",
    category: "base-components",
    description: "Tabbed navigation for switching between content panels.",
    variants: [
      { name: "underline", label: "Underline" },
      { name: "pills", label: "Pills" },
      { name: "enclosed", label: "Enclosed" },
    ],
    props: [
      {
        name: "tabs",
        type: "{ label: string; value: string; content: ReactNode }[]",
        required: true,
        description: "Tab definitions.",
      },
      {
        name: "activeTab",
        type: "string",
        required: false,
        description: "Controlled active tab.",
      },
      {
        name: "onChange",
        type: "(value: string) => void",
        required: false,
        description: "Tab change handler.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Tabs tabs={[\n  { label: 'Preview', value: 'preview', content: <Preview /> },\n  { label: 'Code', value: 'code', content: <Code /> },\n]} />`,
      },
      { framework: "vue", language: "vue", code: `<PfTabs :tabs="tabs" />` },
      {
        framework: "angular",
        language: "html",
        code: `<pf-tabs [tabs]="tabs"></pf-tabs>`,
      },
    ],
    tags: ["navigation", "layout"],
  },
  {
    id: "accordion",
    name: "Accordion",
    slug: "accordion",
    category: "base-components",
    description: "Expandable/collapsible content sections.",
    variants: [
      { name: "default", label: "Default" },
      { name: "bordered", label: "Bordered" },
      { name: "separated", label: "Separated" },
    ],
    props: [
      {
        name: "items",
        type: "{ title: string; content: ReactNode }[]",
        required: true,
        description: "Accordion items.",
      },
      {
        name: "multiple",
        type: "boolean",
        default: "false",
        required: false,
        description: "Allow multiple open.",
      },
      {
        name: "defaultOpen",
        type: "number[]",
        required: false,
        description: "Initially open indices.",
      },
    ],
    codeExamples: [
      {
        framework: "react",
        language: "tsx",
        code: `<Accordion items={[\n  { title: 'Section 1', content: 'Content 1' },\n  { title: 'Section 2', content: 'Content 2' },\n]} />`,
      },
      {
        framework: "vue",
        language: "vue",
        code: `<PfAccordion :items="items" />`,
      },
      {
        framework: "angular",
        language: "html",
        code: `<pf-accordion [items]="items"></pf-accordion>`,
      },
    ],
    tags: ["disclosure", "content"],
  },
];

/**
 * Get a base component by its slug.
 */
export function getBaseComponent(slug: string): ComponentMeta | undefined {
  return baseComponentsRegistry.find((c) => c.slug === slug);
}

/**
 * Get all base component slugs (for route generation).
 */
export function getBaseComponentSlugs(): string[] {
  return baseComponentsRegistry.map((c) => c.slug);
}
