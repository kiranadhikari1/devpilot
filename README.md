# DevPilot

**Your codebase, understood.**

DevPilot is a local-first frontend concept for a developer assistant that will help people explore repositories. This milestone is intentionally a UI-only skeleton.

## Current scope

- Responsive React and TypeScript dashboard shell
- Local navigation between dashboard, repositories, AI chat preview, and settings
- Dark developer-focused visual system using Tailwind CSS and shadcn/ui-style components
- Clearly labeled illustrative chat content
- Chat composer, repository actions, and unfinished controls are disabled

There is no backend, API client, repository indexing, authentication, persistence, or AI provider integration. The chat preview cannot submit a prompt and the app makes no network requests. No API keys or credentials are included, requested, or stored. The UI has no sensitive user data to encrypt.

Future backend, authentication, data storage, encryption, and BYOK decisions will be made before those features are introduced. Keep this app local during this phase; do not deploy it yet.

## Local setup

Requirements: Node.js 22 or later and npm 10 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The development server is configured for localhost only.

## Quality checks

```bash
npm run test
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
apps/web/       React UI, local preview data, and frontend tests
docs/           Project decisions and future architecture notes
```

## Planned next steps

1. Refine the local frontend and its interaction states.
2. Design a backend/API boundary and repository access flow.
3. Decide authentication, storage, privacy, and encryption requirements.
4. Separately choose whether and how AI providers and BYOK are supported.
5. Add repository indexing and AI features only after those decisions.
