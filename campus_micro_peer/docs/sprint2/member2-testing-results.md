# Sprint 2 - Member 2 Testing Results

## Test environment

- Backend dependencies are installed.
- `node --test test/*.test.js` is available through `npm test`.
- The suite uses Express with `supertest` and mocks only Mongoose persistence boundaries.
- This verifies the real JWT middleware, profile routes, validator chains, semester route, and logout route without requiring a local MongoDB binary.

## Executed validation completed

The following checks were executed:

- `node --check` for every JavaScript file under `backend`
- `git diff --check`
- Branch and worktree inspection
- `npm test`: 16 API integration tests passed
- Live MongoDB/backend verification passed

The JavaScript syntax, dependency, and whitespace checks passed.

## Security scenarios executed

The automated suite exercises:

1. Profile GET with valid, missing, invalid, expired, and revoked/mismatched sessions
2. Profile PATCH with valid/invalid names and semesters 1, 5, and 8
3. Semester 0, 9, decimal, negative, string, and null rejection
4. Empty, null, and array profile body rejection
5. Protected and unexpected profile fields rejected
6. Semester endpoint authentication and ordered semester data
7. Logout invalidates the previously issued JWT
8. Another student's profile route is not exposed
9. Suspended accounts are rejected
10. Database errors return generic 500 responses without exposing internal detail
11. Semester initialization uses repeated idempotent upserts

The most recent automated run completed with 16 passing tests and no failures.

The frontend auth branch was reviewed for endpoint, request, response, and header compatibility. It uses `/auth/login`, `/auth/register`, `/auth/logout`, `/users/me`, `/semesters`, Bearer auth, and `data` response fields, all of which match this backend. No frontend changes were necessary.

A separate live backend/MongoDB smoke test also passed for registration, login, profile retrieval/update, semester listing, logout, and revoked-token rejection.

## Expected results

| Scenario | Expected status |
|---|---|
| Valid profile operations | 200 |
| Missing or invalid authentication | 401 |
| Invalid semester or protected field | 400 |
| Revoked session after logout | 401 |
| No endpoint for another student's `/me` profile | 404 |
| Unexpected server/database failure | 500 |
