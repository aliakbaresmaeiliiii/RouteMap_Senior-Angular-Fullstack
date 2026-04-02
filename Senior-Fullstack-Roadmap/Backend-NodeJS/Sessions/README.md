# Backend - Sessions

## Goal
Implement server-side session authentication using secure cookies and a session store, with safe lifecycle and CSRF protection.

## What to learn
- Session basics:
  - Server-side session state vs stateless tokens
  - Session ID lifecycle and rotation
- Cookie security:
  - `HttpOnly`, `Secure`, `SameSite`, and correct expiration
- Session store:
  - When you need Redis/DB (scaling and multi-instance support)
- CSRF:
  - Protect cookie-based auth with CSRF tokens (if using cookie auth for state-changing requests)

## Senior best practices checklist
- Rotate session ID on login to prevent session fixation.
- Store session data server-side; keep cookie payloads minimal.
- Use secure cookie defaults in production-like setups.
- Plan session invalidation:
  - logout
  - password change
  - session timeout/absolute expiration
- Add CSRF protection for state-changing endpoints when appropriate.

## Practice ideas
- Implement:
  - `POST /login` sets session + cookie
  - `POST /logout` destroys session
  - `GET /me` returns current user from session
- Add tests for:
  - session expiration behavior
  - session id rotation on login
  - unauthorized access without a session cookie

## Definition of done
- You can describe session lifecycle and show secure cookie/CSRF handling in your implementation.

