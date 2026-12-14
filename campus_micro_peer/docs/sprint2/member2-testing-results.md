# Sprint 2 - Member 2 Testing Results

## Test environment

- Syntax validation was executed across all backend JavaScript files.
- A local MongoDB server (`mongod`) was not available in the environment.
- A live backend could not be started because Member 1's application requires MongoDB at startup.
- No existing backend test framework or test script was available.

## Static validation completed

The following checks were executed:

- `node --check` for every JavaScript file under `backend`
- `git diff --check`
- Branch and worktree inspection

The JavaScript syntax and whitespace checks passed.

## Security scenarios awaiting live execution

The following scenarios require MongoDB and an actual registered/login session:

1. GET profile with valid JWT
2. GET profile without JWT
3. GET profile with invalid JWT
4. GET profile with expired JWT
5. PATCH full name
6. PATCH semester 5
7. PATCH semester 1
8. PATCH semester 8
9. PATCH semester 0
10. PATCH semester 9
11. PATCH decimal semester 2.5
12. PATCH negative semester
13. PATCH `role`
14. GET semesters
15. Logout and reuse previous JWT
16. Attempt to update another student's profile

## Expected results

| Scenario | Expected status |
|---|---|
| Valid profile operations | 200 |
| Missing or invalid authentication | 401 |
| Invalid semester or protected field | 400 |
| Revoked session after logout | 401 |
| No endpoint for another student's `/me` profile | Not accessible; 404 or route-not-found |
| Unexpected server/database failure | 500 |

No live API test result is claimed above. Install/start MongoDB and provide a strong `.env` before live verification.
