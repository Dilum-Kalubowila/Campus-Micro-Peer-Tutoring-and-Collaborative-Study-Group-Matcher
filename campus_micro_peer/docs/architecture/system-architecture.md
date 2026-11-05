
# System Architecture

## Architecture style
Layered client-server architecture with a modular monolithic backend. React web and Flutter mobile clients share one backend API, business rules, MongoDB database and file-storage service.

```mermaid
flowchart TB
  USERS["Users: Students, Peer Tutors, Administrators"]
  subgraph CLIENTS["Client Layer"]
    WEB["Web Application<br/>React + Vite"]
    MOBILE["Mobile Application<br/>Flutter + Dart"]
  end
  subgraph API_LAYER["API / Backend Layer"]
    API["HTTPS REST API<br/>Node.js + Express"]
    AUTH["Authentication & Profiles"]
    ACADEMIC["Semester & Module Management"]
    MATERIALS["Learning Materials"]
    TUTORING["Tutoring Requests, Offers & Sessions"]
    MATCH["Peer Matching"]
    GROUPS["Study Groups & Memberships"]
    NOTIFY["Notifications"]
    ADMIN["Admin & Moderation"]
    MW["Middleware: JWT authentication • authorization • validation • rate limiting"]
    API --> AUTH
    API --> ACADEMIC
    API --> MATERIALS
    API --> TUTORING
    API --> MATCH
    API --> GROUPS
    API --> NOTIFY
    API --> ADMIN
    API -.-> MW
  end
  subgraph DATA["Data Layer"]
    DB[("MongoDB + Mongoose")]
    FILES[("Cloud File Storage<br/>Cloudinary / AWS S3")]
  end
  USERS --> WEB
  USERS --> MOBILE
  WEB -->|"HTTPS / JSON"| API
  MOBILE -->|"HTTPS / JSON"| API
  AUTH --> DB
  ACADEMIC --> DB
  MATERIALS --> DB
  MATERIALS -->|"secure upload/download"| FILES
  TUTORING --> DB
  MATCH --> DB
  GROUPS --> DB
  NOTIFY --> DB
  ADMIN --> DB
```

## Main flows
1. User signs in through either client; backend authenticates and returns an access token.
2. Client requests semester and module data through the REST API.
3. Students browse resources across semesters, while backend checks `currentSemester` for every upload.
4. Students create tutoring requests; peers submit offers; requester accepts one offer; backend creates a session.
5. Students create and join study groups; membership is stored separately.
6. Administrators moderate users and content through role-protected endpoints.

## Technology choices
- React + Vite: web client
- Flutter + Dart: Android/iOS client
- Node.js + Express: REST backend
- MongoDB + Mongoose: document database and schema validation
- Cloudinary or AWS S3: file storage
- JWT access tokens: API authentication (refresh-token design to be finalized)
- OpenAPI/Swagger: API documentation

## Security boundaries
All authorization and semester restrictions are enforced on the backend. The client UI is not a security boundary. Validate uploaded file size/type, verify module/semester consistency, store secrets in environment variables, and use HTTPS in deployment.
