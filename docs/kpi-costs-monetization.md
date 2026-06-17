# KPI, koszty wdrożenia i monetyzacja

## KPI aplikacji

- Dostępność serwerów: procent serwerów ze statusem `ONLINE`.
- Liczba otwartych incydentów: incydenty o statusie innym niż `ROZWIAZANY`.
- Liczba zadań serwisowych w toku: zadania `PLANOWANE` i `W_TRAKCIE`.
- Średnie wykorzystanie CPU i pamięci: wskaźnik ryzyka przeciążenia.
- Liczba incydentów wysokiego priorytetu: incydenty `WYSOKI` i `KRYTYCZNY`.
- Czas zamknięcia incydentu: planowany KPI dla kolejnej wersji po dodaniu historii zmian.

## Analiza kosztów wdrożenia

Wersja demonstracyjna jest tania w uruchomieniu, ponieważ używa lokalnej bazy SQLite i jednego procesu aplikacji.

Szacunkowe koszty małego wdrożenia:

- Hosting aplikacji Next.js: 0-25 EUR miesięcznie dla wersji demonstracyjnej lub małego zespołu.
- Backup pliku SQLite: 0-10 EUR miesięcznie przy prostym backupie plikowym.
- Domena i certyfikat TLS: 10-20 EUR rocznie, certyfikat może być darmowy przez Let's Encrypt.
- Praca wdrożeniowa: 1-3 dni robocze na konfigurację, testy i import danych.
- Utrzymanie: 2-4 godziny miesięcznie na aktualizacje zależności i kontrolę kopii zapasowych.

Dla produkcji rekomendowane byłoby przeniesienie danych do zarządzanej bazy, dodanie SSO i audytu zmian.

## Model monetyzacji

Aplikacja może być monetyzowana w modelu SaaS albo jako wdrożenie on-premise:

- Plan Starter: małe zespoły, limit serwerów, podstawowe KPI.
- Plan Business: większa liczba serwerów, historia zmian, eksport raportów.
- Plan Enterprise: SSO, audyt, integracje monitoringu, wsparcie SLA.
- Wdrożenie jednorazowe: opłata za instalację i konfigurację w infrastrukturze klienta.

W tej wersji projektowej monetyzacja jest koncepcją biznesową, a nie częścią techniczną aplikacji.
