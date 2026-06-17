# Diagram architektury

```mermaid
flowchart LR
  userBrowser[PrzeglądarkaUżytkownika] --> nextApp[NextJsAppRouter]
  nextApp --> ui[KomponentyUI]
  nextApp --> api[RouteHandlersAPI]
  ui --> roleHeader[NagłówekRoliDemo]
  roleHeader --> api
  api --> validation[WalidacjaZod]
  api --> authorization[AutoryzacjaRoli]
  api --> sqlite[SQLiteBetterSqlite3]
  sqlite --> dbFile[(PlikSQLite)]
```

## Opis

Aplikacja działa jako jeden projekt Next.js. Interfejs użytkownika komunikuje się z endpointami API przez `fetch`. Baza danych to lokalny plik SQLite obsługiwany biblioteką `better-sqlite3`, bez ORM i bez Prisma.

Autoryzacja jest demonstracyjna: użytkownik przełącza rolę Administrator lub Operator w interfejsie. Wybrana rola jest przekazywana do API w nagłówku `x-demo-role`. Endpointy administracyjne oraz usuwanie danych sprawdzają tę rolę i zwracają błąd `403`, jeśli aktywny jest Operator.

Takie podejście spełnia wymagania projektu przy minimalnej złożoności technicznej i bez implementowania własnego systemu uwierzytelniania.
