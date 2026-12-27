# ✨ Nuxt 4 starter ✨

This is a boilerplate for starting Nuxt4 projects with Vite, TypeScript, ESLint, Tailwind CSS and Nuxt UI

## Features

- **Vite ⚡**: Utilize the fast build tool for web development.
- **TypeScript 🛡️**: Write safer and more maintainable code with TypeScript.
- **ESLint & Prettier 🧹**: Maintain code quality and consistency with ESLint (Flat config) and Prettier.
- **Tailwind CSS 🌬️**: Rapidly build custom user interfaces with Tailwind CSS.
- **Nuxt UI ✨**: Accessible, themeable component library built on Tailwind CSS.
- **Custom Composables 🛠️**: Load data from your API with `useApiFetch`.

## Prerequisites

Before getting started, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (`^22.22.3`, `^24.15.0` or `>=26`, as required by Nuxt)
- [pnpm](https://pnpm.io/installation). It switches to the version pinned in `package.json` by itself

## Installation

1. Clone the repo:

```bash
git clone https://github.com/mdotme/nuxt-starter my-awesome-project
```

1. Navigate to the cloned directory:

```bash
cd my-awesome-project
```

1. Install deps:

```bash
pnpm i
```

## Configuration

1. In the root directory, there is example env file: `.env.example`.
2. Copy to `.env`:

```bash
cp .env.example .env
```

1. Modify `.env`. `NUXT_PUBLIC_API_BASE` is the base URL of your API. It is read at runtime, so set it as an environment variable where you deploy.

- **ESLint & Prettier**: Configuration files for ESLint in `eslint.config.mts` file.
- **pnpm**: Settings are in the `pnpm-workspace.yaml` file.
- **Tailwind CSS**: Customize Tailwind CSS settings in the `./app/assets/css/main.css` file.

## Project structure

See [CODING.md](./CODING.md).

## Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.
