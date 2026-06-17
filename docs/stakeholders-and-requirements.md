# Interesariusze i wymagania

## Interesariusze

- Administrator Linux: zarządza serwerami, aktualizacjami i incydentami.
- Operator IT: rejestruje zdarzenia, aktualizuje statusy i wykonuje zadania.
- Kierownik IT: monitoruje KPI, ryzyka i obciążenie pracami serwisowymi.
- Właściciel biznesowy systemu: chce znać wpływ infrastruktury na usługi biznesowe.
- Audytor lub dział bezpieczeństwa: potrzebuje informacji o zmianach, incydentach i odpowiedzialności.

## Wymagania funkcjonalne

- System umożliwia przegląd KPI infrastruktury na pulpicie.
- System pozwala dodawać, edytować i usuwać serwery Linux.
- System pozwala dodawać, edytować i usuwać zadania serwisowe.
- System pozwala dodawać, edytować i usuwać incydenty.
- System zawiera panel administracyjny dla użytkowników i ról.
- System rozróżnia role Administrator i Operator.
- System blokuje operacje administracyjne dla operatora.
- System waliduje dane formularzy przed zapisem.
- System zwraca czytelne błędy API i pokazuje je w UI.
- System zapisuje dane w lokalnej bazie SQLite.

## Wymagania niefunkcjonalne

- Prostota wdrożenia: uruchomienie przez `npm install`, `npm run db:reset`, `npm run dev`.
- Czytelność: interfejs i dokumentacja są po polsku.
- Przenośność: baza danych jest lokalnym plikiem SQLite.
- Utrzymywalność: kod jest podzielony na API, walidację, bazę i komponenty UI.
- Bezpieczeństwo wersji demo: brak haseł w projekcie i brak własnego systemu uwierzytelniania.
- Rozszerzalność: w przyszłości można podłączyć zewnętrzny system logowania, np. SSO.
