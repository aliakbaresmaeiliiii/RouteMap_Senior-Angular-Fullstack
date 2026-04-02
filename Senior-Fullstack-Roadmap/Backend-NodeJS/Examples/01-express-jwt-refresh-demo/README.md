# Example: Express JWT + Refresh Rotation

## What this example builds
- Secure user signup/login (password hashing)
- Access token verification middleware
- Refresh token rotation (reused refresh tokens are rejected)
- Protected `GET /auth/me` endpoint

## Acceptance checks (must pass)
- `POST /auth/signup` creates a user and returns `201`.
- `POST /auth/login` returns `accessToken` and `refreshToken`.
- `GET /auth/me` works when called with `Authorization: Bearer <accessToken>`.
- `POST /auth/refresh` rotates refresh tokens:
  - The newest refresh token works.
  - Reusing an old refresh token fails.
- `POST /auth/logout` invalidates the refresh token.

## How to run
1. `cd 01-express-jwt-refresh-demo`
2. `npm install`
3. Copy `.env.example` to `.env` and update secrets.
4. `npm start`
5. Use the request examples in the test plan section.

## Test plan
Use any REST client (Postman, Insomnia, curl).

1. Signup:
   - `POST http://localhost:3000/auth/signup`
   - Body: `{ "email": "a@test.com", "password": "Str0ngPass!" }`
2. Login:
   - `POST http://localhost:3000/auth/login`
   - Body: same email/password
3. Me:
   - `GET http://localhost:3000/auth/me`
   - Header: `Authorization: Bearer <accessToken>`
4. Refresh:
   - `POST http://localhost:3000/auth/refresh`
   - Body: `{ "refreshToken": "<refreshToken>" }`
5. Logout:
   - `POST http://localhost:3000/auth/logout`
   - Body: `{ "refreshToken": "<refreshToken>" }`

