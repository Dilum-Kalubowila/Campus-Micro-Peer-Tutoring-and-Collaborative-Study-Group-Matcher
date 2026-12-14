# Sprint 2 - Member 2 Security Implementation

## Implemented files

- `backend/src/middleware/requireAuth.js`
- `backend/src/controllers/userController.js`
- `backend/src/routes/userRoutes.js`
- `backend/src/routes/semesterRoutes.js`
- `backend/src/services/semesterService.js`
- `backend/src/validators/profileValidator.js`
- `backend/src/app.js`
- `backend/.env.example`

## Authentication

Protected routes read `Authorization: Bearer <accessToken>`. The middleware:

1. Requires the Bearer header.
2. Verifies the signature with `JWT_SECRET`.
3. Allows only the HS256 signing algorithm.
4. Requires `sub` and `jti` claims.
5. Loads the referenced user from MongoDB.
6. Rejects missing, suspended, or inactive accounts.
7. Confirms the matching database-backed session is active and unexpired.
8. Attaches the user and token ID as `req.user` and `req.tokenId`.

Invalid, missing, expired, and revoked tokens return HTTP 401. Database failures are passed to the application error handler rather than reported as authentication failures.

## Logout

Member 1's logout controller deletes the `Session` row identified by the authenticated user and `req.tokenId`. The strengthened middleware then rejects reuse of that JWT because no matching session remains.

## Profile protection

`GET /api/v1/users/me` and `PATCH /api/v1/users/me` use the same authentication middleware. There are no routes accepting another student's ID, so users cannot read or modify another profile through these endpoints.

Protected fields such as `role`, `passwordHash`, and `accountStatus` are rejected by the profile validator. The update controller only assigns `fullName` and `currentSemester`.

## Semester initialization

Startup initializes Semester 1 through Semester 8 after MongoDB connects and before the HTTP server starts listening. Records use `updateOne(..., { upsert: true })`, making initialization safe and idempotent.
