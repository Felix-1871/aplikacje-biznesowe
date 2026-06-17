# Opis API

API działa w ramach Next.js Route Handlers. Dane wejściowe są walidowane przez Zod. Błędy zwracane są w formacie:

```json
{ "error": "Opis błędu" }
```

Operacje administracyjne wymagają nagłówka:

```http
x-demo-role: ADMIN
```

## Serwery

- `GET /api/servers` - lista serwerów.
- `POST /api/servers` - dodanie serwera.
- `PUT /api/servers/{id}` - edycja serwera.
- `DELETE /api/servers/{id}` - usunięcie serwera, tylko Administrator.

Pola: `hostname`, `ipAddress`, `osVersion`, `environment`, `status`, `owner`, `cpuLoad`, `memoryUsage`, `notes`.

## Zadania serwisowe

- `GET /api/tasks` - lista zadań wraz z nazwą serwera.
- `POST /api/tasks` - dodanie zadania.
- `PUT /api/tasks/{id}` - edycja zadania.
- `DELETE /api/tasks/{id}` - usunięcie zadania, tylko Administrator.

Pola: `serverId`, `title`, `priority`, `scheduledDate`, `status`, `assignee`, `notes`.

## Incydenty

- `GET /api/incidents` - lista incydentów wraz z nazwą serwera.
- `POST /api/incidents` - dodanie incydentu.
- `PUT /api/incidents/{id}` - edycja incydentu.
- `DELETE /api/incidents/{id}` - usunięcie incydentu, tylko Administrator.

Pola: `serverId`, `severity`, `status`, `summary`, `rootCause`, `resolutionNotes`.

## Użytkownicy

- `GET /api/users` - lista użytkowników, tylko Administrator.
- `POST /api/users` - dodanie użytkownika, tylko Administrator.
- `PUT /api/users/{id}` - edycja użytkownika, tylko Administrator.
- `DELETE /api/users/{id}` - usunięcie użytkownika, tylko Administrator.

Pola: `name`, `email`, `role`.

## Pulpit KPI

- `GET /api/summary` - zagregowane dane dla pulpitu: liczba serwerów, statusy, średnie CPU i pamięć, otwarte incydenty, zadania w toku oraz priorytetowe incydenty.
