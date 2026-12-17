# 🪵 HearthWood

A personal static blog built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

[**🖥️ Live Site (Vercel)**](https://hearth-wood-omega.vercel.app/)

## ✨ Features

- [x] Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com)
- [x] Smooth animations and page transitions
- [x] Light / dark mode support
- [x] Customizable theme colors & banner
- [x] Fully responsive design
- [x] Static search powered by [Pagefind](https://pagefind.app/)
- [x] Extended Markdown support (Admonitions, GitHub repo cards, Expressive Code)
- [x] Automatic table of contents
- [x] RSS feed

## 🚀 Local Development

1. Clone the repository:
   ```sh
   git clone [https://github.com/](https://github.com/)<your-username>/HearthWood.git
   cd HearthWood

```

2. Install dependencies (requires [pnpm](https://pnpm.io)):
```sh
pnpm install

```


3. Start the local development server:
```sh
pnpm dev

```


4. Customize site settings in `src/config.ts` and deployment settings in `astro.config.mjs`.

## 📝 Writing a New Post

Create a new post using the CLI command:

```sh
pnpm new-post <filename>

```

Posts are stored in `src/content/posts/` and use the following frontmatter structure:

```yaml
---
title: My Blog Post Title
published: 2026-12-17
description: Short summary of the post.
image: ./cover.jpg
tags: [Tech, Web]
category: Development
draft: false
---

```

## ⚡ Commands

All commands are run from the root of the project:

| Command | Action |
| --- | --- |
| `pnpm install` | Installs dependencies |
| `pnpm dev` | Starts local dev server at `localhost:4321` |
| `pnpm build` | Builds production site to `./dist/` |
| `pnpm preview` | Previews the production build locally |
| `pnpm check` | Runs type and code checks |
| `pnpm format` | Formats code using Biome |
| `pnpm new-post <filename>` | Creates a new blog post |
| `pnpm astro ...` | Runs Astro CLI commands (`add`, `check`, etc.) |

## 📄 License

This project is licensed under the MIT License.

```

```