<div align="center">

# Malcolm Sikolia

### Multidisciplinary Professional

Music, education, software, and the systems that connect them.

[Portfolio](https://sikolia.vivaceke.co.ke) · [GitHub](https://github.com/Tksagake) · [Vivace](https://vivaceke.co.ke)

</div>

---

## About this project

This repository contains the source code for Malcolm Sikolia's personal portfolio and experimental web workspace.

The portfolio brings together the different disciplines Malcolm works across: music composition and education, product development, software engineering, and entrepreneurship. It is intentionally personal rather than a conventional corporate profile — including a little self-awareness about the number of projects, browser tabs, and unfinished plans involved.

The site is both a professional introduction and a living record of an interdisciplinary practice.

## What you'll find

- **Personal portfolio** — an overview of Malcolm's work, approach, and areas of practice.
- **Projects and ecosystem** — a snapshot of the tools, products, and organisations around the work.
- **The team** — a small fictional leadership team, because apparently one Malcolm is not enough.
- **A working application foundation** — dashboard, authentication, data-table, form, and account patterns that can support future experiments.

## Areas of work

| Area | Focus |
| --- | --- |
| Music | Composition, arranging, notation, music technology, and creative practice. |
| Music education | Teaching, curriculum development, student support, and learning experiences. |
| Software and product development | Web applications, product architecture, interfaces, and practical tooling. |
| Entrepreneurship | Building and operating projects, teams, and creative initiatives. |

## Selected projects

A few of the projects connected to Malcolm's work:

- **[Vivace](https://vivaceke.co.ke)** — music education, training, and creative development.
- **Nzumari** — a workspace and publishing platform for African composers.
- **Mitihani House** — examination and assessment tooling for music education.
- **Harmonize & Groove** — workshops and learning experiences around composition, arranging, songwriting, and technology.

Projects evolve independently; this list is an introduction, not a promise that every idea is currently shipping.

## Technology

The application is built with:

- [Next.js](https://nextjs.org/) and [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) and [shadcn/ui](https://ui.shadcn.com/)
- [Supabase](https://supabase.com/) for authentication and backend services
- [TanStack Query](https://tanstack.com/query) and [TanStack Table](https://tanstack.com/table)
- [Motion](https://motion.dev/) for interface animation
- [Bun](https://bun.sh/) for package management and local development

## Run locally

### Requirements

- [Bun](https://bun.sh/) (recommended)
- Node.js if you prefer to use npm
- Supabase project credentials for features that require authentication or backend access

### Setup

```bash
git clone https://github.com/Tksagake/boilerplate-stater.git
cd boilerplate-stater
bun install
```

Create a local environment file using the example:

```bash
cp env.example.txt .env.local
```

Add the required values to `.env.local`, then start the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

| Command | Description |
| --- | --- |
| `bun dev` | Start the development server. |
| `bun run build` | Create a production build. |
| `bun start` | Start the production server. |
| `bun run typecheck` | Run the TypeScript checker. |
| `bun run lint` | Run Oxlint. |
| `bun run format` | Format the codebase with Oxfmt. |
| `bun run cleanup -- --help` | Show options for the optional feature-cleanup utility. |

For Supabase authentication setup, see [docs/supabase_setup.md](./docs/supabase_setup.md). For deployment, see [docs/deployment.md](./docs/deployment.md).

## Project structure

```text
src/
├── app/             # Next.js routes and layouts
├── components/      # Shared UI, layout, and marketing components
├── features/        # Feature-oriented application modules
├── hooks/           # Reusable React hooks
├── lib/             # Shared utilities and service clients
├── config/          # Application configuration
├── constants/       # Shared constants and demo data
├── styles/          # Global styles and themes
└── types/           # Shared TypeScript types

public/
└── sikolia/         # Portfolio team imagery
```

## Project status

This is an actively evolving personal project. Some application areas are functional foundations or extension points rather than finished, production-ready services. Check the relevant code and configuration before relying on a feature in a production deployment.

## Credits and license

The application builds on the open-source Next.js and shadcn dashboard ecosystem, including work from [Kiranism's Next Shadcn Dashboard Starter](https://github.com/Kiranism/next-shadcn-dashboard-starter). See the repository's [LICENSE](./LICENSE) for licensing terms and applicable attribution.

---

<div align="center">

**Malcolm Sikolia — Multidisciplinary Professional**

Built across music, education, software, and an unreasonable number of open tabs.

</div>
