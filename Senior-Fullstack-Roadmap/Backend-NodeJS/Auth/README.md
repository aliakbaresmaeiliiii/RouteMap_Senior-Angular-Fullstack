# Backend - Auth (NodeJS)

## Goal
Implement authentication flows safely: validate inputs, hash secrets properly, and protect against common attack vectors.

## What to learn
- Password security:
  - Hashing (bcrypt/argon2), salting, and correct verification
- Login/signup flow:
  - Validation and consistent error responses
  - Rate limiting (to slow brute force)
- Security basics:
  - HTTPS-only assumptions, secure cookie flags (if used), CORS policy
  - Account enumeration prevention (avoid leaking “user exists”)
  - Auditing/logging without leaking secrets
- API boundary:
  - Keep auth logic isolated and easy to test (handlers call a service)

## Senior best practices checklist
- Use strong password hashing with sane parameters (and keep them configurable).
- Validate all inputs with a schema (server-side).
- Normalize auth errors to the same outward message/code.
- Rate limit authentication endpoints and add basic lockout/backoff strategy.
- Avoid returning sensitive details (stack traces, internal IDs) to clients.
- Ensure secure defaults in headers and cookie settings (where relevant).

## Practice ideas
- Build endpoints:
  - `POST /signup`
  - `POST /login`
- Add:
  - input schema validation
  - rate limiting
  - integration tests for happy path + common failures

## Definition of done
- You can describe how you prevent brute force and account enumeration, and you have repeatable tests for auth behaviors.

