
# REST API Specification (Draft)

Base path: `/api/v1`  
Format: JSON. Protected routes require `Authorization: Bearer <accessToken>`. File uploads use multipart form data.

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register` | No | Register student |
| POST | `/auth/login` | No | Login |
| GET | `/users/me` | Yes | Current profile |
| PATCH | `/users/me` | Yes | Update profile |
| GET | `/semesters` | Yes | List eight semesters |
| GET | `/semesters/:semesterId/modules` | Yes | List semester modules |
| GET | `/materials` | Yes | Browse/filter materials |
| GET | `/materials/:id` | Yes | Material details |
| POST | `/materials` | Student | Upload material metadata/file |
| DELETE | `/materials/:id` | Owner/Admin | Remove material |
| POST | `/tutoring-requests` | Student | Create help request |
| GET | `/tutoring-requests` | Yes | Browse/filter requests |
| GET | `/tutoring-requests/:id` | Yes | Request details |
| POST | `/tutoring-requests/:id/offers` | Student | Offer tutoring |
| PATCH | `/tutoring-offers/:id` | Request owner | Accept/decline offer |
| GET | `/sessions` | Participant | List own sessions |
| PATCH | `/sessions/:id/status` | Participant | Complete/cancel session |
| GET | `/study-groups` | Yes | Browse groups |
| POST | `/study-groups` | Student | Create group |
| POST | `/study-groups/:id/join` | Student | Join/request to join |
| POST | `/study-groups/:id/leave` | Member | Leave group |
| GET | `/notifications` | Yes | List own notifications |
| PATCH | `/notifications/:id/read` | Owner | Mark notification read |
| POST | `/reports` | Yes | Report content/user |
| GET | `/admin/reports` | Admin | Review reports |
| GET | `/admin/users` | Admin | Manage users |
| PATCH | `/admin/users/:id/status` | Admin | Suspend/activate account |

## Example register request
```json
{
  "fullName": "Example Student",
  "email": "student@university.edu",
  "password": "Use-a-strong-password",
  "currentSemester": 3
}
```

## Example login request
```json
{
  "email": "student@university.edu",
  "password": "Use-a-strong-password"
}
```

## Example success response
```json
{
  "success": true,
  "message": "Request completed",
  "data": {}
}
```

## Example error response
```json
{
  "success": false,
  "message": "You can upload materials only to your registered semester",
  "code": "SEMESTER_UPLOAD_FORBIDDEN"
}
```

## API conventions
- Use `201` for successful creation, `200` for successful reads/updates, `400` for invalid input, `401` for unauthenticated, `403` for forbidden, `404` for missing resources, and `500` for unexpected server errors.
- Validate all request bodies and path parameters.
- Never trust a user ID, role, or semester supplied by the client when it can be derived from the authenticated account.
- Add pagination to list endpoints (`page`, `limit`) and filters as query parameters.
- Publish the final contract using OpenAPI/Swagger after the team agrees on schemas.
