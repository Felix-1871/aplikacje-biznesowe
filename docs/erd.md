# ERD / model danych

```mermaid
erDiagram
  USERS {
    integer id PK
    text name
    text email
    text role
  }

  SERVERS {
    integer id PK
    text hostname
    text ipAddress
    text osVersion
    text environment
    text status
    text owner
    integer cpuLoad
    integer memoryUsage
    text notes
  }

  MAINTENANCE_TASKS {
    integer id PK
    integer serverId FK
    text title
    text priority
    text scheduledDate
    text status
    text assignee
    text notes
  }

  INCIDENTS {
    integer id PK
    integer serverId FK
    text severity
    text status
    text summary
    text rootCause
    text resolutionNotes
    text createdAt
  }

  SERVERS ||--o{ MAINTENANCE_TASKS : posiada
  SERVERS ||--o{ INCIDENTS : posiada
```

Model danych jest celowo prosty. Encje operacyjne są powiązane z serwerem przez klucz obcy `serverId`. Użytkownicy są osobną tabelą administracyjną wykorzystywaną w panelu.
