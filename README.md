# Browser Extension Starter

A modern browser extension starter kit for building Chrome/Firefox extensions with a fast, type-safe, and well-structured development experience.

## Tech Stack

- [WXT](https://wxt.dev) — Next-gen browser extension framework
- [React 19](https://react.dev) — UI library
- [Tailwind CSS v4](https://tailwindcss.com) — Utility-first CSS framework
- [Lucide Icons](https://lucide.dev) — Icon library
- [@wxt-dev/i18n](https://github.com/wxt-dev/wxt-i18n) — Internationalization

## Quick Start

### Use This Template

Click the **"Use this template"** button at the top of this repository to create a new repo from this template.

### Local Development

```bash
# Clone your new repo
git clone https://github.com/your-username/your-repo.git
cd your-repo

# Install dependencies
pnpm install

# Start dev server (Chrome)
pnpm dev

# Start dev server (Firefox)
pnpm dev:firefox
```

WXT will automatically open a browser with your extension loaded and hot-reload on changes.

## Project Structure

```
.
├── assets/                 # Static assets (CSS, images)
│   └── tailwindcss.css      # Tailwind v4 entry + theme variables
├── components/              # React components
│   ├── settings/            # Settings page components
│   └── ui/                  # shadcn/ui components
├── entrypoints/            # Extension entry points
│   ├── background.ts        # Service worker (background script)
│   ├── content.ts           # Content script
│   ├── options/             # Options page (full settings page)
│   └── popup/               # Popup (toolbar click UI)
├── hooks/                   # Custom React hooks
├── lib/                     # Shared utilities and storage
│   ├── storage.ts           # WXT storage helpers + React hooks
│   └── utils.ts             # cn() classname merge utility
├── locales/                 # i18n message files
│   ├── en.yml
│   └── zh_CN.yml
├── public/                  # Static files served at extension root
│   └── icon/                # Extension icons (16/32/48/96/128)
├── components.json          # shadcn/ui config
├── tsconfig.json            # TypeScript config
└── wxt.config.ts            # WXT config (manifest, plugins, aliases)
```

## Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server for Chrome with HMR |
| `pnpm dev:firefox` | Start dev server for Firefox with HMR |
| `pnpm build` | Build for production (Chrome) |
| `pnpm build:firefox` | Build for production (Firefox) |
| `pnpm zip` | Package extension into a zip for Chrome |
| `pnpm zip:firefox` | Package extension into a zip for Firefox |
| `pnpm compile` | Type-check with TypeScript (no emit) |

## Customization Guide

### Manifest Configuration

Edit [`wxt.config.ts`](./wxt.config.ts) to configure your extension's manifest:

```ts
export default defineConfig({
  manifest: {
    name: 'My Extension',
    description: 'A cool extension',
    default_locale: 'en',
    permissions: ['storage'],
  },
});
```

### Adding Entry Points

WXT uses file-based conventions. Create files under `entrypoints/`:

- `entrypoints/popup/` — Toolbar popup UI
- `entrypoints/options/` — Full settings page
- `entrypoints/background.ts` — Service worker
- `entrypoints/content.ts` — Content script injected into pages
- `entrypoints/newtab/` — Custom new tab page

See [WXT Entry Points](https://wxt.dev/guide/essentials/entrypoints.html) for more.

### Adding UI Components

This project uses [shadcn/ui](https://ui.shadcn.com). Add new components via CLI:

```bash
pnpm dlx shadcn@latest add dialog
pnpm dlx shadcn@latest add dropdown-menu
```

Components are saved to `components/ui/` and are yours to customize.

### Internationalization (i18n)

Translation files live in `locales/`. Add a new language by creating a new YAML file:

```
locales/
├── en.yml       # English (default)
└── zh_CN.yml    # Simplified Chinese
```

Use in components:

```tsx
import { i18n } from '#i18n';

i18n.t('hello'); // → "Hello"
i18n.t('greeting', { name: 'World' }); // → "Hello, World"
```

### Storage

WXT provides a storage API with React hooks. See [`lib/storage.ts`](./lib/storage.ts) for the pattern:

```ts
import { storage } from '#imports';

const myItem = storage.defineItem<string>('local:myKey', {
  defaultValue: 'default',
});

// Read
await myItem.getValue();

// Write
await myItem.setValue('new value');
```

### Icons

Icons are from [Lucide](https://lucide.dev). Import directly in components:

```tsx
import { Settings, Globe, Info } from 'lucide-react';
```

## License

[MIT](./LICENSE)