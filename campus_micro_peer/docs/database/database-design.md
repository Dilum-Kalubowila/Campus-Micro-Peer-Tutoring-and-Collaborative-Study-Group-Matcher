
# MongoDB Database Design

Database: MongoDB. ODM: Mongoose. Use ObjectId references between collections.

## Collections

| Collection | Key fields | Relationships |
|---|---|---|
| users | fullName, email, passwordHash, role, currentSemester, accountStatus | uploads materials, requests tutoring, creates groups |
| semesters | semesterNumber, name, isActive | one semester has many modules |
| modules | moduleCode, moduleName, semesterId, isActive | belongs to semester |
| materials | title, description, resourceType, semesterId, moduleId, uploadedBy, storageKey, status | belongs to module/semester and uploader |
| tutoringRequests | requestedBy, moduleId, semesterId, title, description, preferredTimes, status | receives offers |
| tutoringOffers | requestId, tutorId, message, proposedStartAt, proposedEndAt, status | belongs to request and tutor |
| tutoringSessions | requestId, offerId, studentId, tutorId, scheduledStartAt, scheduledEndAt, status | created from accepted offer |
| studyGroups | name, description, createdBy, moduleId, semesterId, maxMembers, visibility, status | has memberships |
| groupMemberships | groupId, userId, membershipRole, status, joinedAt | joins users to groups |
| notifications | userId, type, title, message, relatedEntityType, relatedEntityId, isRead | belongs to user |
| reports | reportedBy, targetType, targetId, reason, status, reviewedBy | content/user moderation |
| auditLogs | actorId, action, targetType, targetId, reason, createdAt | records administrative actions |

## ER / relationship diagram
```mermaid
erDiagram
 USERS ||--o{ MATERIALS : uploads
 SEMESTERS ||--o{ MODULES : contains
 SEMESTERS ||--o{ MATERIALS : categorizes
 MODULES ||--o{ MATERIALS : categorizes
 USERS ||--o{ TUTORING_REQUESTS : creates
 MODULES ||--o{ TUTORING_REQUESTS : concerns
 TUTORING_REQUESTS ||--o{ TUTORING_OFFERS : receives
 USERS ||--o{ TUTORING_OFFERS : submits
 TUTORING_OFFERS ||--o| TUTORING_SESSIONS : results_in
 USERS ||--o{ STUDY_GROUPS : creates
 MODULES ||--o{ STUDY_GROUPS : organizes
 STUDY_GROUPS ||--o{ GROUP_MEMBERSHIPS : has
 USERS ||--o{ GROUP_MEMBERSHIPS : joins
 USERS ||--o{ NOTIFICATIONS : receives
 USERS ||--o{ REPORTS : submits
 USERS ||--o{ AUDIT_LOGS : performs
```

## Important indexes
- `users.email`: unique
- `semesters.semesterNumber`: unique
- `modules`: unique compound index on `{ moduleCode, semesterId }`
- `materials`: indexes on `{ semesterId, moduleId, status, createdAt }`
- `tutoringRequests`: indexes on `{ moduleId, status, createdAt }`
- `tutoringOffers`: index on `{ requestId, status }`
- `groupMemberships`: unique compound index on `{ groupId, userId }`
- `notifications`: index on `{ userId, isRead, createdAt }`

## Business constraints
1. A student's `currentSemester` is stored on the user record and is authoritative.
2. Material creation must compare authenticated user's current semester with requested semester.
3. Validate that `module.semesterId` equals the material's semester.
4. Students can browse materials from all eight semesters; upload permission is narrower.
5. A tutoring request can have multiple offers, but acceptance must be atomic so only one offer is accepted for a request.
6. Group membership must enforce capacity and prevent duplicate active membership.
7. Store files in object storage, not as large binary documents in MongoDB.
8. Use timestamps and enumerated status values consistently.

## Semester data seed
Create eight semester records with `semesterNumber` values 1 through 8. Add the actual module catalogue supplied by your university.
