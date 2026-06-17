"use client";

import { useEffect, useState } from "react";
import { EntityManager } from "@/components/entity-manager";
import { PageHeader } from "@/components/ui";
import type { LinuxServer } from "@/lib/types";

export default function TasksPage() {
  const [servers, setServers] = useState<LinuxServer[]>([]);

  useEffect(() => {
    fetch("/api/servers")
      .then((response) => response.json())
      .then(setServers);
  }, []);

  return (
    <div>
      <PageHeader
        description="Planowanie aktualizacji, restartów, przeglądów bezpieczeństwa i innych prac utrzymaniowych na serwerach Linux."
        title="Zadania serwisowe"
      />
      <EntityManager
        columns={[
          { name: "title", label: "Zadanie" },
          { name: "serverHostname", label: "Serwer" },
          { name: "priority", label: "Priorytet" },
          { name: "scheduledDate", label: "Data" },
          { name: "status", label: "Status" },
          { name: "assignee", label: "Odpowiedzialny" },
        ]}
        createLabel="Dodaj zadanie"
        emptyText="Brak zadań serwisowych."
        endpoint="/api/tasks"
        fields={[
          {
            name: "serverId",
            label: "Serwer",
            type: "select",
            options: servers.map((server) => ({
              label: server.hostname,
              value: server.id,
            })),
          },
          { name: "title", label: "Tytuł zadania" },
          {
            name: "priority",
            label: "Priorytet",
            type: "select",
            options: ["NISKI", "SREDNI", "WYSOKI", "KRYTYCZNY"].map((value) => ({
              label: value,
              value,
            })),
          },
          { name: "scheduledDate", label: "Planowana data", type: "date" },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: ["PLANOWANE", "W_TRAKCIE", "ZAKONCZONE"].map((value) => ({
              label: value,
              value,
            })),
          },
          { name: "assignee", label: "Odpowiedzialny" },
          { name: "notes", label: "Notatki", type: "textarea" },
        ]}
        title="CRUD zadań serwisowych"
      />
    </div>
  );
}
