# DevPilot

**Your codebase, understood.**

DevPilot is a local-first frontend concept for a developer assistant that will help people explore repositories.

## Current frontend functionality

- Responsive React and TypeScript dashboard, repositories, chat-preview, and settings views
- Add a GitHub repository URL from the dashboard or repositories view
- Validate GitHub URL format locally and normalize clone-style `.git` suffixes
- Detect duplicate repository URLs after canonicalization
- Show a temporary repository card with the owner, name, entered URL, and actual local date added
- Clearly label description and programming language as not fetched placeholder fields
- Show indexing status as **Not Indexed**
- Remove repository previews from the current tab

Repository previews are held in frontend memory only. Refreshing the page clears them. The app does not contact GitHub, verify public/private visibility, fetch repository metadata or source files, or start indexing. The AI chat remains illustrative mock content with a disabled composer. There is no backend, database, authentication, AI provider integration, or credential configuration.

No environment variables or credentials are required for this frontend-only milestone. The app has no sensitive data to encrypt.

## Local setup

Requirements: Node.js 22 or later and npm 10 or later.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`). The development server binds to localhost only.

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
docs/           Current architecture and project decisions
```

## Planned next steps

1. Refine the local frontend and its interaction states.
2. Design a backend/API boundary and repository access flow.
3. Decide authentication, storage, privacy, and encryption requirements.
4. Separately choose whether and how AI providers and BYOK are supported.
5. Add metadata retrieval, indexing, and AI features only after those decisions.
