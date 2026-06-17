export type Role = "ADMIN" | "OPERATOR";

export type ServerStatus = "ONLINE" | "OSTRZEZENIE" | "OFFLINE";
export type Environment = "PRODUKCJA" | "TEST" | "DEV";
export type Priority = "NISKI" | "SREDNI" | "WYSOKI" | "KRYTYCZNY";
export type TaskStatus = "PLANOWANE" | "W_TRAKCIE" | "ZAKONCZONE";
export type IncidentStatus = "NOWY" | "ANALIZA" | "ROZWIAZANY";

export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
};

export type LinuxServer = {
  id: number;
  hostname: string;
  ipAddress: string;
  osVersion: string;
  environment: Environment;
  status: ServerStatus;
  owner: string;
  cpuLoad: number;
  memoryUsage: number;
  notes: string;
};

export type MaintenanceTask = {
  id: number;
  serverId: number;
  serverHostname?: string;
  title: string;
  priority: Priority;
  scheduledDate: string;
  status: TaskStatus;
  assignee: string;
  notes: string;
};

export type Incident = {
  id: number;
  serverId: number;
  serverHostname?: string;
  severity: Priority;
  status: IncidentStatus;
  summary: string;
  rootCause: string;
  resolutionNotes: string;
  createdAt: string;
};
