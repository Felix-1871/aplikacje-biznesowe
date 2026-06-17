import { z } from "zod";

export const serverSchema = z.object({
  hostname: z.string().min(3, "Nazwa hosta musi mieć co najmniej 3 znaki"),
  ipAddress: z
    .string()
    .regex(
      /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/,
      "Podaj poprawny adres IPv4",
    ),
  osVersion: z.string().min(3, "Podaj wersję systemu"),
  environment: z.enum(["PRODUKCJA", "TEST", "DEV"]),
  status: z.enum(["ONLINE", "OSTRZEZENIE", "OFFLINE"]),
  owner: z.string().min(2, "Podaj właściciela biznesowego"),
  cpuLoad: z.coerce.number().min(0).max(100),
  memoryUsage: z.coerce.number().min(0).max(100),
  notes: z.string().default(""),
});

export const taskSchema = z.object({
  serverId: z.coerce.number().int().positive(),
  title: z.string().min(4, "Tytuł musi mieć co najmniej 4 znaki"),
  priority: z.enum(["NISKI", "SREDNI", "WYSOKI", "KRYTYCZNY"]),
  scheduledDate: z.string().min(8, "Podaj datę planowanego działania"),
  status: z.enum(["PLANOWANE", "W_TRAKCIE", "ZAKONCZONE"]),
  assignee: z.string().min(2, "Podaj osobę odpowiedzialną"),
  notes: z.string().default(""),
});

export const incidentSchema = z.object({
  serverId: z.coerce.number().int().positive(),
  severity: z.enum(["NISKI", "SREDNI", "WYSOKI", "KRYTYCZNY"]),
  status: z.enum(["NOWY", "ANALIZA", "ROZWIAZANY"]),
  summary: z.string().min(5, "Opis incydentu musi mieć co najmniej 5 znaków"),
  rootCause: z.string().default(""),
  resolutionNotes: z.string().default(""),
});

export const userSchema = z.object({
  name: z.string().min(2, "Podaj imię i nazwisko"),
  email: z.string().email("Podaj poprawny adres e-mail"),
  role: z.enum(["ADMIN", "OPERATOR"]),
});
