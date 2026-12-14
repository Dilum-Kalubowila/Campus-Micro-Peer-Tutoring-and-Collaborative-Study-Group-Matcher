# Sprint 2 - Member 2 API Documentation

All responses use JSON and the existing project conventions:

```json
{
  "success": true,
  "message": "Message",
  "data": {}
}
```

Protected requests require:

```http
Authorization: Bearer <accessToken>
```

## Get current profile

```http
GET /api/v1/users/me
Authorization: Bearer <accessToken>
```

Success - `200`:

```json
{
  "success": true,
  "message": "Profile retrieved",
  "data": {
    "id": "<user-id>",
    "fullName": "Example Student",
    "email": "student@university.edu",
    "currentSemester": 3,
    "role": "student",
    "profileImage": null,
    "availability": []
  }
}
```

Password hashes, JWTs, session tokens, and account status are not returned.

## Update current profile

```http
PATCH /api/v1/users/me
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "fullName": "Updated Student",
  "currentSemester": 5
}
```

Allowed fields:

- `fullName`: string, 2-100 characters after trimming
- `currentSemester`: JSON number, integer, 1-8

Success - `200`:

```json
{
  "success": true,
  "message": "Profile updated",
  "data": {
    "id": "<user-id>",
    "fullName": "Updated Student",
    "email": "student@university.edu",
    "currentSemester": 5,
    "role": "student",
    "profileImage": null,
    "availability": []
  }
}
```

Invalid input - `400`:

```json
{
  "success": false,
  "errors": [
    {
      "field": "currentSemester",
      "message": "Current semester must be an integer from 1 to 8"
    }
  ]
}
```

## List semesters

```http
GET /api/v1/semesters
Authorization: Bearer <accessToken>
```

Success - `200`:

```json
{
  "success": true,
  "message": "Semesters retrieved",
  "data": [
    {
      "semesterNumber": 1,
      "name": "Semester 1",
      "description": "Academic semester 1",
      "isActive": true
    }
  ]
}
```

The complete response contains active semesters sorted numerically from 1 through 8.

## Status codes

| Status | Meaning |
|---|---|
| 200 | Profile or semester request succeeded |
| 400 | Invalid or protected profile field |
| 401 | Missing, invalid, expired, or revoked authentication |
| 500 | Unexpected server/database failure |
