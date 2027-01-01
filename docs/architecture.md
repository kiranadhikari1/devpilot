# Current architecture

The current milestone is a local-only browser UI. React state holds repository URL previews for the lifetime of the current page. There is no API client, server, database, authentication, external service integration, or persistent storage.

```mermaid
flowchart LR
  Browser[Local React + Vite UI] --> Parser[Client-side GitHub URL parser]
  Parser --> State[In-memory repository previews]
  Browser --> Chat[Static mock chat preview]
```

Adding a repository parses the user-entered URL locally, extracts the owner and repository name, normalizes the URL, checks duplicates against current in-memory state, and shows a preview card. The card marks its description and programming language as not fetched and shows the indexing state as **Not Indexed**. Removing a card only changes current in-memory state.

No GitHub API request is made. Visibility is not checked, metadata and source files are not retrieved, and repository contents are not indexed. Preview items disappear on refresh. The chat page uses static illustrative content only; its composer and send button are disabled. There is no AI SDK, embedding code, RAG pipeline, provider credential, or AI processing.

## Future boundary

Backend and AI architecture are intentionally undecided. Before adding them, define explicit interfaces and security boundaries between the UI, API, repository ingestion, persistence, and optional AI providers. Provider choice and BYOK behavior must remain separate decisions. Do not add credentials or begin external integration as part of this frontend-only milestone.
