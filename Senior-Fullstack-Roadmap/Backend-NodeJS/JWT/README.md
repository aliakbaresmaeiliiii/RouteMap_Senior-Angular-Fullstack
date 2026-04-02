# Backend - JWT

## Goal
Build a robust token-based auth system with correct verification, safe expiry/refresh patterns, and clear revocation strategy.

## What to learn
- Token anatomy:
  - `exp`, `iat`, `nbf`, and required claims (`iss`, `aud` where appropriate)
- Verification:
  - Correct signature validation (avoid weak/unsafe algorithms)
  - Key management and rotation strategy
  - Expiry handling and small clock-skew leeway
- Access vs refresh:
  - Short-lived access tokens
  - Refresh token rotation (recommended)
- Revocation:
  - How you invalidate refresh tokens on logout/credential change
  - Optional blacklist strategy (only if you truly need it)

## Senior best practices checklist
- Never store refresh tokens in unsafe places (prefer httpOnly secure cookies when feasible).
- Use a consistent “token service” abstraction: issue, verify, refresh, revoke.
- Validate tokens strictly and handle errors uniformly (401 vs 403 appropriately).
- Keep refresh rotation atomic (avoid accepting old refresh tokens after rotation).
- Record enough audit data to investigate auth incidents without leaking secrets.

## Practice ideas
- Implement:
  - `POST /login` -> access + refresh
  - `POST /refresh` -> rotate refresh + issue new access
  - `POST /logout` -> revoke refresh
- Add tests for:
  - expired access token
  - reused/rotated refresh token
  - invalid signature/claims

## Definition of done
- You can explain the lifecycle of access/refresh tokens and demonstrate correct rotation/revocation behavior.

