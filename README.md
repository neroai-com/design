# Nero Design System

The canonical design system for all Nero platform apps. Tailwind CSS v4 + shadcn/ui with OKLCH color tokens, full light/dark mode, and 55 accessible components.

> **This repo supersedes** both `neroai-com/clovr-design-system` and `neroai-com/minimal-next-starter`, which are now archived.

## Quick Start

```bash
npm install
npm run dev     # http://localhost:3000
```

## What's Included

### 55 UI Components

| Category | Components |
|----------|-----------|
| **Layout** | Card, Separator, Aspect Ratio, Resizable, Scroll Area, Sidebar, Direction |
| **Navigation** | Breadcrumb, Navigation Menu, Menubar, Pagination, Tabs |
| **Forms** | Button, Input, Textarea, Checkbox, Radio Group, Select, Native Select, Switch, Slider, Toggle, Toggle Group, Calendar, Combobox, Input OTP, Input Group, Field, Label |
| **Feedback** | Alert, Badge, Progress, Skeleton, Spinner, Sonner (Toast), Empty |
| **Overlay** | Dialog, Alert Dialog, Sheet, Drawer, Popover, Hover Card, Tooltip, Context Menu, Dropdown Menu, Command |
| **Data** | Table, Accordion, Collapsible, Avatar, Carousel, Chart, Item, Kbd |
| **Composition** | Button Group |

### Design Tokens (OKLCH)

All colors use the OKLCH perceptual color space for consistent appearance across light and dark modes.

| Token | Light | Dark |
|-------|-------|------|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` |
| `--primary` | `oklch(0.205 0 0)` | `oklch(0.87 0 0)` |
| `--secondary` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--muted` | `oklch(0.97 0 0)` | `oklch(0.269 0 0)` |
| `--accent` | `oklch(0.97 0 0)` | `oklch(0.371 0 0)` |
| `--destructive` | `oklch(0.58 0.22 27)` | `oklch(0.704 0.191 22.216)` |

### Radius Scale

```
--radius: 0.625rem (10px base)
--radius-sm: 0.375rem
--radius-md: 0.5rem
--radius-lg: 0.625rem (base)
--radius-xl: 0.875rem
--radius-2xl: 1.125rem
--radius-3xl: 1.375rem
--radius-4xl: 1.625rem
```

### Fonts

- **Sans**: Geist (via `next/font/google`)
- **Mono**: Geist Mono, Fira Code
- **Serif**: Asar

## Architecture

```
app/
  globals.css        # OKLCH tokens, Tailwind theme, base layer
  layout.tsx         # Root layout with Geist font + ThemeProvider
  page.tsx           # Component gallery / preview
components/
  theme-provider.tsx # next-themes wrapper
  ui/                # 55 shadcn/ui components
hooks/
  use-mobile.ts      # 768px breakpoint hook
lib/
  utils.ts           # cn() — clsx + tailwind-merge
components.json      # shadcn/ui config (radix-nova style)
```

## Patterns

### Component API

All components use `data-slot` attributes for structural styling:

```tsx
<button data-slot="button" data-variant="primary" data-size="default" />
```

### Variant Management

CVA (Class Variance Authority) handles variants on Button, Badge, Toggle, etc.:

```tsx
const buttonVariants = cva("...", {
  variants: {
    variant: { default: "...", destructive: "...", outline: "..." },
    size: { default: "...", sm: "...", lg: "...", icon: "..." },
  },
});
```

### Composition

Components compose via slots:

```tsx
<Card>
  <CardHeader>
    <CardTitle />
    <CardDescription />
    <CardAction />
  </CardHeader>
  <CardContent />
  <CardFooter />
</Card>
```

### Dark Mode

Toggle via `class` strategy (next-themes):

```tsx
<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
  {children}
</ThemeProvider>
```

## Using in Other Projects

Copy `components/ui/`, `lib/utils.ts`, `hooks/`, and the CSS tokens from `globals.css` into your project. The `components.json` configures shadcn CLI for adding new components:

```bash
npx shadcn@latest add [component-name]
```

## Stack

| Package | Purpose |
|---------|---------|
| `tailwindcss` v4 | Utility-first CSS |
| `@tailwindcss/postcss` | PostCSS integration |
| `shadcn` v4 | Component generator |
| `radix-ui` | Headless accessible primitives |
| `class-variance-authority` | Variant management |
| `tailwind-merge` | Safe class merging |
| `clsx` | Conditional classNames |
| `lucide-react` | Icons |
| `framer-motion` | Animations |
| `next-themes` | Dark mode |
| `recharts` | Charts |
| `sonner` | Toast notifications |
| `cmdk` | Command palette |
| `embla-carousel-react` | Carousel |
| `react-day-picker` | Calendar |
| `react-resizable-panels` | Resizable layouts |
| `vaul` | Drawer |
