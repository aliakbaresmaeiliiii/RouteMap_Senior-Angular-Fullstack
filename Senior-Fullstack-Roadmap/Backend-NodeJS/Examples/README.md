# Backend - NodeJS Examples

## Goal
Practice backend building blocks end-to-end: routes, auth middleware, validation, error handling, and tests.

## Suggested example set
- Auth API (choose one model: JWT or Sessions):
  - signup/login/logout
  - `GET /me` protected endpoint
  - refresh flow or session invalidation depending on model
- Protected resource CRUD:
  - endpoints require auth
  - basic authorization checks (ownership/roles as a simple start)
- Reliability basics:
  - request validation
  - consistent error responses
  - rate limiting for sensitive routes

## Backend example best practices
- Keep controllers thin; move business logic into services.
- Validate request bodies/params with schemas.
- Centralize error formatting (so UI gets consistent responses).
- Included starter code:
  - `01-express-jwt-refresh-demo/` — Express JWT auth + refresh token rotation (in-memory store)
- Each example should include:
- An `EXAMPLE_TEMPLATE.md`-based README with acceptance checks and a test plan (use the shared template at `Senior-Fullstack-Roadmap/EXAMPLE_TEMPLATE.md`).
- Add automated tests for core flows (at least login/logout + protected access).

## Definition of done
- Each example can be executed and verified with repeatable tests and a clear “how to run” note.

