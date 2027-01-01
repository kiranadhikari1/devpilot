# DevPilot

**Your codebase, understood.**

DevPilot is an AI developer assistant for exploring public GitHub repositories, indexing source code, and asking codebase questions with grounded file citations.

## Foundation

This first milestone establishes the monorepo, a responsive dashboard shell, a typed Express API, shared request contracts, and the PostgreSQL/Prisma data model. Repository ingestion, authentication, and AI chat are planned follow-on features and are not presented as working yet.

## Stack

- **Web:** React, TypeScript, Vite, Tailwind CSS v4, shadcn/ui-style primitives, Lucide
- **API:** Node.js, TypeScript, Express, Zod
- **Data:** PostgreSQL, Prisma ORM 7, pgvector
- **Workspace:** npm workspaces

## Requirements

- Node.js 22 or later
- npm 10 or later
- A PostgreSQL database with permission to enable the `vector` extension

Docker is not required. A hosted PostgreSQL database such as Neon can be used.

## Run locally

```bash
npm install
Copy-Item .env.example .env
```

Set `DATABASE_URL` and `DIRECT_URL` in `.env`. Then generate Prisma Client and apply the initial schema:

```bash
npm run db:generate
npm run db:migrate
npm run dev
```

The dashboard runs at `http://localhost:5173`. The API health endpoint is `http://localhost:4000/api/health`.

If no database URL is configured, the API and dashboard still start and report the database as not configured. No sample repositories or fake indexing activity are shown.

## Workspace layout

```text
apps/
  api/        Express API and Prisma client
  web/        React dashboard
packages/
  shared/     Shared Zod schemas and TypeScript contracts
prisma/       PostgreSQL schema and migrations
docs/         Architecture notes and decisions
```

## Commands

```bash
npm run dev          # start API and web app
npm run typecheck    # typecheck all workspaces
npm run build        # build shared package, API, and web app
npm run db:generate  # generate Prisma Client
npm run db:migrate   # create/apply a local development migration
npm run db:deploy    # apply committed migrations
```

## Security baseline

- Secrets stay in environment variables and `.env` is ignored by Git.
- The API uses Helmet, strict CORS, request validation, and bounded JSON payloads.
- Repository contents will be treated as untrusted input and will never be executed.
- Authentication and ownership enforcement are required before user data endpoints are added.

## Roadmap

1. Foundation and dashboard shell (current)
2. Public GitHub repository metadata and indexing jobs
3. Source filtering, chunking, embeddings, and pgvector retrieval
4. Grounded AI chat with file/line citations and conversation history
5. Authentication, rate limits, integration tests, and deployment
