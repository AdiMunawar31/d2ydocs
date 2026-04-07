# D2YDOCS — Modern UI Component Library & Documentation Platform

A scalable, multi-theme UI component documentation system built with React, TypeScript, TailwindCSS v4, and Redux Toolkit. Following enterprise-level SOLID architecture principles.

## Quick Start

```bash
npm install
npm run dev
```

## Architecture

### Layer System

```
Tokens Layer (CSS custom properties)
    ↓
Theme Layer (neobrutalism, glassmorphism, minimal, soft-ui, material)
    ↓
Base Components Layer (button, textfield, checkbox, switch, radio, select, toggle, toast, card, modal, tab, accordion)
    ↓
Composed Components Layer (navbar, footer, hero, sidebar, form, data-display)
    ↓
Layouts Layer (dashboard, auth, marketing, docs)
    ↓
Patterns Layer (pricing, testimonials, faq, stats)
    ↓
Docs Layer (preview, code, props table, framework switcher)
    ↓
App Layer (routing, providers, shell)
```

### Folder Structure

```
src/
├── app/                  # Application shell
│   ├── App.tsx
│   ├── providers/        # Redux, Theme, Docs context
│   ├── router/           # Route definitions
│   └── layout/           # Main, Docs, Content layouts
│
├── features/             # Feature-based modules
│   ├── docs/             # Documentation engine
│   │   ├── layout/       # Sidebar, Header, Content
│   │   ├── components/   # Tabs, Preview, PropsTable, CodeBlock
│   │   └── store/        # Docs state (framework, theme, search)
│   ├── base-components/  # Docs pages per primitive
│   ├── components/       # Docs pages per composed component
│   ├── layouts/          # Layout documentation
│   ├── patterns/         # Pattern documentation
│   └── themes/           # Theme switcher, filter, store
│
├── components/ui/        # Actual UI components
│   ├── base/             # Primitives (button, textfield, etc.)
│   ├── composed/         # Built from primitives (navbar, footer)
│   ├── layouts/          # Layout components
│   └── shared/           # CodeBlock, CopyButton, PreviewBox
│
├── config/               # Registry-driven configuration
│   ├── navigation.config.ts
│   ├── base-components.config.ts
│   ├── components.config.ts
│   ├── layouts.config.ts
│   └── themes.config.ts
│
├── store/                # Redux root
├── styles/               # Global CSS, theme overrides, tokens
├── lib/                  # Utilities (cn, copy, highlight)
├── types/                # TypeScript definitions
└── pages/                # Page components
```

### SOLID Principles

- **S** (Single Responsibility): Each component owns one concern. Button.tsx renders; button.variants.ts resolves styles; button.theme.ts handles theme overrides.
- **O** (Open/Closed): Variants are extensible via config registries without modifying existing code.
- **L** (Liskov Substitution): All base components share a consistent API pattern (variant, size, color, disabled).
- **I** (Interface Segregation): Types are separated (component.ts, docs.ts, theme.ts) — consumers import only what they need.
- **D** (Dependency Inversion): Themes are injected via CSS custom properties and context, not hardcoded in components.

### Registry-Driven Architecture

Adding a new component:

1. Add entry to `config/base-components.config.ts`
2. Create component folder in `components/ui/base/<name>/`
3. Create docs page in `features/base-components/<name>/`
4. Add route in `features/base-components/routes.ts`

The sidebar, navigation, and docs system automatically pick up new entries.

### Theme Support

All themes are defined in `config/themes.config.ts` and styled via:

- CSS custom properties in `styles/themes/*.css`
- Component-level theme overrides in `*.theme.ts` files
- Global theme switching via Redux + `data-theme` attribute

Supported themes: Standard Modern, Neobrutalism, Glassmorphism, Minimal, Soft UI, Material.

### Multi-Framework Code Examples

Each component in the registry includes code examples for React, Vue, and Angular. The framework switcher is global (persisted in Redux state).

## Tech Stack

- React 19 + TypeScript
- TailwindCSS v4 (no config file — uses `@theme` directive)
- Redux Toolkit
- React Router v7
- Lucide React icons
- Vite 6

## Design System

See [DESIGN.md](./DESIGN.md) for the full design system specification including color philosophy, typography rules, elevation principles, and component styling guidelines.
