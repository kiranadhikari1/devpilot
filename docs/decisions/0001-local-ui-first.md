# Decision 0001: Start with a local UI-only skeleton

- **Status:** Accepted
- **Date:** 2027-01-01

## Context

The application needs a polished interface before the backend and AI provider architecture are chosen.

## Decision

Build and verify the frontend locally first. Use clearly labeled static preview content where the UI needs an example. Disable unfinished actions and do not configure network integrations, credentials, persistence, indexing, or AI processing.

## Consequences

- The chat screen can be reviewed without any provider calls or usage charges.
- No secrets or user data are required in local development.
- Backend, encryption, authentication, and BYOK choices remain open until their requirements are designed.
- Deployment waits until the user requests it after local review.
