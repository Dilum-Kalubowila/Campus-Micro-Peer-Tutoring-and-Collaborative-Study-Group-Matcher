
# Core User Flows

## Registration and semester selection
```mermaid
flowchart TD
 A[Open app] --> B[Register]
 B --> C[Enter name, university email, password]
 C --> D[Choose current semester 1–8]
 D --> E[Backend validates and creates account]
 E --> F[Student dashboard]
```

## Learning material upload
```mermaid
flowchart TD
 A[Student selects Upload Material] --> B[Choose module and resource]
 B --> C[Backend reads authenticated user's currentSemester]
 C --> D{Module belongs to current semester?}
 D -->|Yes| E[Validate file and save to cloud storage]
 D -->|No| F[Reject request]
 E --> G[Save material metadata in MongoDB]
```

## Peer tutoring
```mermaid
flowchart TD
 A[Student creates help request] --> B[Request appears in dashboard]
 B --> C[Potential tutor views request]
 C --> D[Potential tutor sends date/time offer]
 D --> E[Requester reviews offer]
 E --> F{Accept offer?}
 F -->|Yes| G[Create confirmed session]
 F -->|No| H[Decline or keep request open]
```

## Study groups
```mermaid
flowchart TD
 A[Student browses groups] --> B[Open group details]
 B --> C{Public or private?}
 C -->|Public| D[Join if capacity available]
 C -->|Private| E[Request membership / invitation]
 D --> F[Create membership record]
 E --> F
```
