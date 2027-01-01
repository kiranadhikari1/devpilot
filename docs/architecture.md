# Current architecture

The current milestone is a local-only browser UI. React state holds repository URL previews for the lifetime of the current page. There is no API client, server, database, authentication, external service integration, or persistent storage.

```mermaid
flowchart LR
  Browser[Local React + Vite UI] --> Parser[Client-side GitHub URL parser]
  Parser --> State[In-memory repository previews]
  Browser --> Chat[Static mock chat preview]
```

Adding a repository parses the user-entered URL locally, extracts the owner and repository name, normalizes the URL, checks duplicates against current in-memory state, and shows a preview card. Search, filtering, and sorting operate on that same local state. Detail notes for description and language are entered by the user and labeled as user-provided; no fetched metadata is implied. Indexing is always shown as **Not Indexed**. Removal is confirmed and only changes current in-memory state. The chat preview lets the user select among static, clearly labeled examples; it cannot submit prompts or generate answers.

No GitHub API request is made. Visibility is not checked, metadata and source files are not retrieved, and repository contents are not indexed. Preview items and notes disappear on refresh. The chat page uses static illustrative content only; its composer and send button are disabled. There is no AI SDK, embedding code, RAG pipeline, provider credential, or AI processing.

## Future boundary

Repository state is isolated in `useRepositoryPreviews` with repository-specific types and presentational components. This is the intended seam for a future repository service and persistence adapter; it keeps future asynchronous API details out of view components. No service interface or backend behavior is implemented yet. Backend and AI architecture are intentionally undecided. Before adding them, define explicit interfaces and security boundaries between the UI, API, repository ingestion, persistence, and optional AI providers. Provider choice and BYOK behavior must remain separate decisions. Do not add credentials or begin external integration as part of this frontend-only milestone.
