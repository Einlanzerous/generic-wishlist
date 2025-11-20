# Generic Wishlist

A modern, responsive wishlist application built with Vue 3 and TypeScript. This application allows users to manage their wishlist items with features like URL parsing, drag-and-drop reordering, and a sleek interface.

## Features

- **Add Items via URL**: Automatically parses metadata (OpenGraph tags) from product URLs to populate item details.
- **Drag-and-Drop Reordering**: Organize your wishlist items easily using SortableJS.
- **Responsive Design**: Built with TailwindCSS for a seamless experience across devices.
- **Type Safety**: Fully typed codebase using TypeScript for robust development.

## Tech Stack

- **Framework**: Vue 3
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Pinia
- **Utilities**: SortableJS (for drag-and-drop), Firebase (backend integration)

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
npm run build

# Runs the end-to-end tests
npm run test:e2e
# Runs the tests only on Chromium
npm run test:e2e -- --project=chromium
# Runs the tests of a specific file
npm run test:e2e -- tests/example.spec.ts
# Runs the tests in debug mode
npm run test:e2e -- --debug
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
