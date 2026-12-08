# Bamboe Wanadesa — Vue port

Vue 3 + TypeScript + Vite + Tailwind CSS v4 port of the Next.js `Ecoboo-2026/website` app.
Same markup, tokens and interactions; Next-specific pieces are replaced by Vue equivalents.

## Run

```bash
bun install
bun dev          # http://localhost:5173
bun run build    # vue-tsc type-check + production build into dist/
bun run preview
bun run check    # Biome lint + format check (CI)
bun run check:fix  # Biome lint + format, writing fixes
```

## Lint & format

Biome 2 mirrors the Next.js repo's setup (`biome.jsonc` in this directory): recommended preset,
2-space indent, double quotes, `noUnusedImports` as an error.

Indentation is 2 spaces, pinned in three places so no editor can drift:

- `biome.jsonc` → `formatter.indentStyle: "space"`, `formatter.indentWidth: 2` (authority — the
  formatter rewrites any 4-space or tab input).
- `.editorconfig` → `indent_style = space`, `indent_size = 2` (honoured by every editor).
- `.vscode/settings.json` → `editor.tabSize: 2`, `editor.insertSpaces: true`,
  `editor.detectIndentation: false` (stops VSCode from inferring a different width per file).

Run Biome **from `final-project/`** — it is this app's project root, alongside `package.json`,
`tsconfig.json`, and `node_modules`. Running it from the repository root instead makes
`final-project/` a nested project and fails with `Found a nested root configuration`.

Two additions for this project:

- `html.experimentalFullSupportEnabled` — parses whole `.vue` SFCs, so template usage counts as
  usage (without it, `noUnusedVariables` false-positives on every template-only binding).
- `useVueMultiWordComponentNames` is off: component names mirror the source (`Button`, `Header`,
  `Hero`, …).

## Structure

```
src/
├── assets/main.css        # Tailwind v4 entry: @theme tokens, container utility, @font-face
├── components/
│   ├── layout/            # Navbar, Footer
│   ├── section/
│   │   ├── home/          # Hero, About, Facilities, Products, Cta, News
│   │   ├── products/      # ProductGrid, ProductCard, ProductDetail, ProductSpecifications
│   │   ├── activities/    # ActivityCard, ActivityDetail
│   │   ├── bambo-dictionary/  # BambooEntryCard, BambooProfile, BambooCharacteristics
│   │   └── not-found/     # NotFoundContent
│   └── ui/                # Button, Eyebrow, Header, PageIntro, AsyncImage, SocialIcons, Carousel*
├── lib/                   # data: products, activities, bambo-dictionary, facilities, news
│                          # helpers: format (date/IDR), motion (variants/springs), utils (cn), seo, social paths
├── router/index.ts        # routes + scroll behavior
└── views/                 # one thin view per Next route: meta + data lookup + section composition
```

Each view owns a `components/section/<view>/` folder holding that page's blocks; the view itself
only resolves data (slug lookup, 404 redirect), sets page metadata, and composes sections.
`ui/PageIntro.vue` is the shared centered eyebrow + `<h1>` used by the three list pages.

## Mapping from Next.js

| Next.js | Here |
| --- | --- |
| `app/layout.tsx` | `src/App.vue` + `index.html` |
| `app/page.tsx`, `app/**/page.tsx` | `src/views/*View.vue` via `vue-router` |
| `app/**/[slug]/page.tsx` | `*DetailView.vue`, slug as a prop |
| `notFound()` | redirect to the catch-all `NotFoundView` |
| `generateMetadata()` | `usePageMeta()` in `src/lib/seo.ts` |
| `next/image` | `<img>` with `absolute inset-0 size-full object-cover` (or explicit width/height) |
| `next/link` | `RouterLink` |
| `usePathname()` | `useRoute().path` |
| `"use client"` components | `<script setup>` (everything is client-side) |
| `@radix-ui/react-slot` (`asChild`) | `as` prop on `Button` (`button` \| `a` \| `router-link`) |
| `class-variance-authority` | unchanged, in `ui/button-variants.ts` |
| `next/font/google` | `@fontsource` latin subsets, declared in `main.css` |
| `embla-carousel-react` | `embla-carousel-vue` + provide/inject context |
| `lucide-react` | `@lucide/vue` |
| `globals.css` | `src/assets/main.css` (identical tokens and `container` utility) |

Routes: `/`, `/products`, `/products/:slug`, `/activities`, `/activities/:slug`,
`/bambo-dictionary`, `/bambo-dictionary/:slug`, catch-all 404.

## Animations

Motion for Vue (`motion-v`) drives everything that needs orchestration or a gesture:

- `MotionConfig reduced-motion="user"` in `App.vue` makes every motion-v animation follow the OS
  setting. `src/lib/motion.ts` holds the shared easing, springs and variants
  (`staggerContainer`, `staggerItem`, `swapVariants`, `cardHover` / `cardLift`, `cardSpring`).
- Variants plus `staggerChildren` cascade the product, activity, dictionary, specification and
  characteristic lists; `AnimatePresence` runs the mobile menu and the icon swaps (menu/close,
  copy/check); cards use `whileHover` for their elevation.
- Two effects stay in CSS (`src/assets/main.css`): the `<img>` zoom on card hover, because it
  targets a descendant of the hovered element, and the `AsyncImage` shimmer, a continuous loop
  better left to the compositor. A `prefers-reduced-motion` block neutralises both, along with the
  remaining utility transitions.

## Notes

- Static SPA: deep links need a server rewrite to `index.html` when deployed (Vite preview and
  dev handle it automatically).
- `next/image` optimisation (resizing/format negotiation) has no equivalent here; images are
  served as-is from `public/images`.
- Three deliberate markup deltas to satisfy Biome's a11y rules (the React source was unlinted):
  `role="region"` on the carousel `<section>`, a `<title>` in each social SVG, and a
  `biome-ignore` on the carousel slide's `role="group"` (mirroring the source's own suppression).
