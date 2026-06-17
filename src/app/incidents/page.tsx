"use client";

import { useEffect, useState } from "react";
import { EntityManager } from "@/components/entity-manager";
import { PageHeader } from "@/components/ui";
import type { LinuxServer } from "@/lib/types";

export default function IncidentsPage() {
  const [servers, setServers] = useState<LinuxServer[]>([]);

  useEffect(() => {
    fetch("/api/servers")
      .then((response) => response.json())
      .then(setServers);
  }, []);

  return (
    <div>
      <PageHeader
        description="Rejestr zdarzeń operacyjnych, awarii i problemów wymagających analizy lub działań naprawczych."
        title="Incydenty"
      />
      <EntityManager
        columns={[
          { name: "summary", label: "Opis" },
          { name: "serverHostname", label: "Serwer" },
          { name: "severity", label: "Waga" },
          { name: "status", label: "Status" },
          { name: "createdAt", label: "Data" },
        ]}
        createLabel="Dodaj incydent"
        emptyText="Brak incydentów."
        endpoint="/api/incidents"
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
          {
            name: "severity",
            label: "Waga",
            type: "select",
            options: ["NISKI", "SREDNI", "WYSOKI", "KRYTYCZNY"].map((value) => ({
              label: value,
              value,
            })),
          },
          {
            name: "status",
            label: "Status",
            type: "select",
            options: ["NOWY", "ANALIZA", "ROZWIAZANY"].map((value) => ({
              label: value,
              value,
            })),
          },
          { name: "summary", label: "Krótki opis", type: "textarea" },
          { name: "rootCause", label: "Przyczyna źródłowa", type: "textarea" },
          { name: "resolutionNotes", label: "Notatki z rozwiązania", type: "textarea" },
        ]}
        title="CRUD incydentów"
      />
    </div>
  );
}
