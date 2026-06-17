# Diagram przypadków użycia

```mermaid
flowchart LR
  admin[Administrator]
  operator[Operator]
  manager[KierownikIT]

  dashboard[PrzeglądaPulpitKPI]
  servers[ZarządzaSerwerami]
  tasks[ZarządzaZadaniamiSerwisowymi]
  incidents[ZarządzaIncydentami]
  users[ZarządzaUżytkownikami]
  reports[AnalizujeRyzyka]

  admin --> dashboard
  admin --> servers
  admin --> tasks
  admin --> incidents
  admin --> users
  admin --> reports

  operator --> dashboard
  operator --> servers
  operator --> tasks
  operator --> incidents

  manager --> dashboard
  manager --> reports
```

Administrator ma pełne uprawnienia do danych i panelu administracyjnego. Operator może pracować na danych operacyjnych, ale operacje administracyjne i usuwanie danych są ograniczone.
