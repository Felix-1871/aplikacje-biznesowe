"use client";

import { EntityManager } from "@/components/entity-manager";
import { PageHeader } from "@/components/ui";

export default function AdminPage() {
  return (
    <div>
      <PageHeader
        description="Panel administracyjny służy do zarządzania użytkownikami i rolami demonstracyjnymi. Dostęp do danych blokuje API, gdy aktywna rola to Operator."
        title="Panel administracyjny"
      />
      <EntityManager
        columns={[
          { name: "name", label: "Imię i nazwisko" },
          { name: "email", label: "E-mail" },
          { name: "role", label: "Rola" },
        ]}
        createLabel="Dodaj użytkownika"
        emptyText="Brak użytkowników albo aktywna rola nie ma uprawnień."
        endpoint="/api/users"
        fields={[
          { name: "name", label: "Imię i nazwisko" },
          { name: "email", label: "E-mail" },
          {
            name: "role",
            label: "Rola",
            type: "select",
            options: [
              { label: "Administrator", value: "ADMIN" },
              { label: "Operator", value: "OPERATOR" },
            ],
          },
        ]}
        title="Użytkownicy i role"
      />
    </div>
  );
}
