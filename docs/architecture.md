# Current architecture

The current milestone is a local-only browser UI. It uses React state for page navigation and has no API client, server, database, authentication, or external service integration.

```mermaid
flowchart LR
  Browser[Local React + Vite UI]
  Browser --> Preview[Explicitly labeled static preview content]
```

The chat page uses static illustrative content only. Its message composer and send button are disabled. There is no submission handler, fetch call, AI SDK, embedding code, RAG pipeline, repository indexer, or credential configuration.

## Future boundary

Backend and AI architecture are intentionally undecided. Before adding them, define explicit interfaces and security boundaries between the UI, API, repository ingestion, persistence, and optional AI providers. Provider choice and BYOK behavior must remain separate decisions. Do not add credentials or begin external integration as part of the UI-only milestone.
