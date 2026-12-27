# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Nuxt 4 starter template with Nuxt UI, Tailwind CSS v4, TypeScript and ESLint. The package manager is pnpm, pinned through `packageManager`.

## Commands

```bash
pnpm i               # also runs `nuxt prepare` (postinstall), which generates .nuxt/
cp .env.example .env # PORT and NUXT_PUBLIC_API_BASE
pnpm dev
pnpm build           # then `pnpm preview`
pnpm generate        # static build
pnpm lint            # single file: pnpm eslint app/pages/index.vue
pnpm lint:fix
pnpm typecheck       # nuxt typecheck (vue-tsc)
```

- There is no test runner.
- TypeScript stays on 6.0.x until typescript-eslint supports 7.
- `tsconfig.json` and `eslint.config.mts` both depend on generated files in `.nuxt/`. If either fails to resolve, run `pnpm nuxt prepare`.
- pnpm settings live in `pnpm-workspace.yaml`; pnpm 11+ ignores the `pnpm` field in `package.json` and non-registry settings in `.npmrc`. A dependency with a build script must be listed in `allowBuilds`. Versions published less than a day ago are rejected by default (`minimumReleaseAge`).

## Architecture

### API layer

All backend calls go through one `$fetch` instance rather than bare `$fetch`/`useFetch`:

- `app/plugins/api.ts` creates it with `baseURL` from `runtimeConfig.public.apiBase` (the `NUXT_PUBLIC_API_BASE` env var, read at runtime; `node .output/server/index.mjs` does not load `.env`) and provides it as `$api`. Interceptors such as auth headers and error handling belong here. Returning it through `provide` is what types `$api` on `useNuxtApp()`, so no manual augmentation is needed.
- For actions (submits, mutations), call `$api` from `useNuxtApp()` directly.
- `useApiFetch()` is `useFetch` bound to `$api` with `createUseFetch`, for loading data in setup with SSR. `createUseFetch` is a compiler macro and must stay an exported declaration in `composables/`. See `app/pages/todos/[id].vue`.

### UI

- `app/app.vue` wraps everything in `<UApp>`, which Nuxt UI needs for toasts, tooltips and overlays. It also renders `<NuxtLayout><NuxtPage /></NuxtLayout>`, so layouts take the page through `<slot />`.
- `@nuxt/ui` registers the Tailwind Vite plugin, `@nuxt/icon`, `@nuxt/fonts` and color mode. Do not add `@tailwindcss/vite` to `nuxt.config.ts`.
- Tailwind is configured in CSS (`app/assets/css/main.css`, `@theme`). There is no `tailwind.config`.
- Lucide icons (`i-lucide-*`) are bundled from `@iconify-json/lucide`. For another set, install its `@iconify-json/*` package, otherwise icons are fetched over the network.

### Directories and type contexts

The layout follows the Nuxt 4 structure. `app/`, `server/`, `shared/` and the root config files are separate TypeScript contexts, each with its own generated tsconfig. Put type augmentations inside the directory they apply to, and don't add `server/tsconfig.json`. `shared/` is for code used by both the app and the server and can't import Vue or Nitro code. `server/` and `shared/` don't exist yet.

### State

There is no store library. Share state with `useState` (see `app/pages/about.vue`), extracted into a composable when more than one component needs it.

## Conventions

`CODING.md` is the full reference. It follows the Google TypeScript Style Guide. File naming:

- `composables/`: `useCamelCase.ts`, same name as the exported function
- `components/`: PascalCase directories and files (`Auth/LoginForm.vue`)
- `middleware/`: `kebab-case.ts`
- `types/`: `kebab-case.types.ts`; enums go in `types/enums/` as `kebab-case.enum.ts`
- `utils/`: `kebab-case.util.ts`
- `constants/`: `kebab-case.const.ts`, with `UPPER_CASE` variables

In `<script setup>`, order code as: props, emits, framework/module composables, custom composables, then everything else.

ESLint enforces `interface` over `type` for object types, no `any`, no type assertions on object literals, function declarations over function expressions, sorted imports, and Prettier formatting.
