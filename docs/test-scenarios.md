# Scenariusze testowe

1. Użytkownik otwiera pulpit i widzi liczbę serwerów, incydentów oraz zadań serwisowych.
2. Administrator dodaje nowy serwer z poprawnym adresem IP i widzi go na liście.
3. Użytkownik próbuje dodać serwer z błędnym adresem IP i otrzymuje komunikat walidacyjny.
4. Administrator edytuje status serwera z `ONLINE` na `OSTRZEZENIE`.
5. Administrator usuwa serwer i rekord znika z listy.
6. Operator próbuje usunąć serwer i otrzymuje błąd braku uprawnień.
7. Użytkownik dodaje zadanie serwisowe przypisane do istniejącego serwera.
8. Użytkownik edytuje status zadania z `PLANOWANE` na `W_TRAKCIE`.
9. Użytkownik dodaje incydent o priorytecie `WYSOKI` i widzi go na liście incydentów.
10. Pulpit pokazuje dodany incydent wysokiego priorytetu w sekcji priorytetowych incydentów.
11. Administrator otwiera panel admina i widzi listę użytkowników.
12. Operator otwiera panel admina i otrzymuje komunikat o braku uprawnień.
13. Administrator dodaje użytkownika z rolą Operator.
14. Próba dodania użytkownika z niepoprawnym e-mailem kończy się błędem walidacji.
15. Po resecie bazy przez `npm run db:reset` aplikacja startuje z danymi demonstracyjnymi.
