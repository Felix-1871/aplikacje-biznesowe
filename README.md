# LinuxOps Manager

LinuxOps Manager to demonstracyjna aplikacja biznesowa do zarządzania serwerami Linux, pracami serwisowymi i incydentami operacyjnymi.

## Uruchomienie

```bash
npm install
npm run db:reset
npm run dev
```

Aplikacja używa Next.js, API Routes i lokalnej bazy SQLite w pliku `data/linuxops.sqlite`.

## Zakres

- Backend i baza danych SQLite bez ORM.
- Demonstracyjna autoryzacja ról: Administrator i Operator.
- Panel administracyjny dla użytkowników.
- CRUD dla serwerów, zadań serwisowych i incydentów.
- Walidacja danych przez Zod.
- Obsługa błędów w API i interfejsie.
- Pełna dokumentacja projektowa w katalogu `docs/`.
