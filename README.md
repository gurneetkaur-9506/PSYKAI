# PSYKAI

**Decode. Discover. Evolve.**

PSYKAI is an AI-powered psychology content aggregation, discovery, and
recommendation platform. The product vision is to help people find psychology
resources, including books, research papers, articles, videos, podcasts, movies,
anime, experts, and curated collections—in one place.

## Product scope

PSYKAI is a content discovery platform, not a coaching, training, task
management, or self-improvement tracking product. Habit trackers, growth and
performance dashboards, daily tasks, to-do lists, personal development
roadmaps, and step-by-step learning paths are out of scope.

## Development status

The repository is establishing its Next.js foundation. The current application
is a minimal static landing page and reusable UI utilities. Search, content
catalogues, recommendations, authentication, persistence, backend services,
and AI features are not implemented yet.

## Technology

- Next.js 14 with the App Router
- React 18 and TypeScript
- Tailwind CSS 3
- shadcn/ui-compatible component configuration

## Getting started

Requires Node.js and npm.

```powershell
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm run build` | Create a production build |
| `npm start` | Serve a completed production build |

There is no automated test suite configured yet.

## Project structure

```text
public/
  assets/                 Design references and static assets
src/
  app/                    App Router pages, layout, and global styles
  components/ui/           Shared UI components
  lib/                     Shared utilities
components.json            shadcn/ui configuration
next.config.mjs            Next.js configuration
postcss.config.mjs         PostCSS and Tailwind integration
tailwind.config.ts         Tailwind theme and content paths
tsconfig.json              TypeScript configuration and src alias
```

The original planning documents and design reference are retained in the
repository root and `public/assets/aistudio/`.
