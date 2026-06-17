"use client";

import { EntityManager } from "@/components/entity-manager";
import { PageHeader } from "@/components/ui";

export default function ServersPage() {
  return (
    <div>
      <PageHeader
        description="Rejestr serwerów Linux z informacją o właścicielu, środowisku, statusie i podstawowym obciążeniu."
        title="Serwery Linux"
      />
      <EntityManager
        columns={[
          { name: "hostname", label: "Host" },
          { name: "ipAddress", label: "IP" },
          { name: "osVersion", label: "System" },
          { name: "environment", label: "Środowisko" },
          { name: "status", label: "Status" },
          { name: "owner", label: "Właściciel" },
        ]}
        createLabel="Dodaj serwer"
        emptyText="Brak serwerów w rejestrze."
        endpoint="/api/servers"
        fields={[
          { name: "hostname", label: "Nazwa hosta" },
          { name: "ipAddress", label: "Adres IP" },
          { name: "osVersion", label: "Wersja Linux" },
          {
            name: "environment",
            label: "Środowisko",
            type: "select",
            options: ["PRODUKCJA", "TEST", "DEV"].map((value) => ({ label: value, value })),
          },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: ["ONLINE", "OSTRZEZENIE", "OFFLINE"].map((value) => ({ label: value, value })),
          },
          { name: "owner", label: "Właściciel biznesowy" },
          { name: "cpuLoad", label: "CPU %", type: "number" },
          { name: "memoryUsage", label: "Pamięć %", type: "number" },
          { name: "notes", label: "Notatki", type: "textarea" },
        ]}
        title="CRUD serwerów"
      />
    </div>
  );
}
