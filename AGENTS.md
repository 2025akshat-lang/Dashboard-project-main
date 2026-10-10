# 📊 Custom Admin Dashboard Application

React + Vite + Tailwind CSS custom dashboard application setup.

## 🚀 Development Server

The project utilizes a standard Vite development server for fast rendering and local execution.

* **Start Local Server**: Run `pnpm run dev` or `npm run dev` to boot the application.
* **Hot Reload**: Changes to source files are reflected instantly in the browser.

## 🏗️ Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

* **`src/main.tsx`** - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element.
* **`src/App.tsx`** - Primary application component and the usual starting point for UI work.
* **`src/index.css`** - Global CSS entrypoint and Tailwind CSS v4 import.
* **`index.html`** - Vite HTML shell containing the `#root` element and loading `src/main.tsx`.
* **`package.json`** - Project dependencies and the Vite build, development, preview, and formatting scripts.
* **`vite.config.ts`** - Vite configuration with React, Tailwind CSS v4 plugins plus the `@` alias mapped to `src/`.
* **`.mise.toml`** - Toolchain versions managing Node.js and pnpm configurations.

## 🛠️ System Dependencies

* **Runtime**: React 19 and React DOM 19
* **Styling**: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
* **Build Tooling**: Vite 6+, TypeScript 5.7, and `@vitejs/plugin-react`
* **Formatting**: Clean formatting workflow

## 🎨 Styling Architecture

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not require an external standalone Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

## 📑 Code Quality & Standards

* Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build pipeline.
* Ensure all JSX tags are closed properly and braces are perfectly balanced.
* Export components as default exports where applicable to keep imports clean.
