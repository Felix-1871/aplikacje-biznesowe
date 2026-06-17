"use client";

import { useEffect, useState } from "react";
import { Card, PageHeader } from "@/components/ui";

type Summary = {
  serverStats: {
    total: number;
    online: number;
    warnings: number;
    offline: number;
    avgCpu: number;
    avgMemory: number;
  };
  openIncidents: { count: number };
  plannedTasks: { count: number };
  criticalIncidents: {
    id: number;
    summary: string;
    severity: string;
    status: string;
    createdAt: string;
  }[];
};

export default function DashboardPage() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    fetch("/api/summary")
      .then((response) => response.json())
      .then(setSummary);
  }, []);

  const stats = summary?.serverStats;

  return (
    <div>
      <PageHeader
        description="Pulpit pokazuje stan infrastruktury Linux, ryzyka operacyjne i najważniejsze KPI dla zespołu utrzymania."
        title="Pulpit operacyjny"
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm text-slate-500">Serwery łącznie</p>
          <p className="mt-2 text-4xl font-bold">{stats?.total ?? "-"}</p>
          <p className="mt-2 text-sm text-slate-600">{stats?.online ?? 0} online</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Alerty infrastruktury</p>
          <p className="mt-2 text-4xl font-bold">{stats?.warnings ?? "-"}</p>
          <p className="mt-2 text-sm text-slate-600">{stats?.offline ?? 0} offline</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Otwarte incydenty</p>
          <p className="mt-2 text-4xl font-bold">{summary?.openIncidents.count ?? "-"}</p>
          <p className="mt-2 text-sm text-slate-600">wymagają koordynacji</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Zadania serwisowe</p>
          <p className="mt-2 text-4xl font-bold">{summary?.plannedTasks.count ?? "-"}</p>
          <p className="mt-2 text-sm text-slate-600">planowane lub w toku</p>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="text-xl font-bold">Wykorzystanie zasobów</h3>
          <p className="mt-4 text-slate-600">
            Średnie CPU: <strong>{stats?.avgCpu ?? 0}%</strong>
          </p>
          <p className="mt-2 text-slate-600">
            Średnia pamięć: <strong>{stats?.avgMemory ?? 0}%</strong>
          </p>
        </Card>
        <Card>
          <h3 className="text-xl font-bold">Priorytetowe incydenty</h3>
          <div className="mt-4 grid gap-3">
            {summary?.criticalIncidents.length ? (
              summary.criticalIncidents.map((incident) => (
                <div className="rounded-xl bg-slate-50 p-3" key={incident.id}>
                  <p className="font-semibold">{incident.summary}</p>
                  <p className="text-sm text-slate-600">
                    {incident.severity} · {incident.status} · {incident.createdAt}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-slate-600">Brak krytycznych incydentów.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
