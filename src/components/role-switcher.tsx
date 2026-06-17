"use client";

import { useRole } from "./role-context";

export function RoleSwitcher() {
  const { role, setRole } = useRole();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Rola demo
      </p>
      <div className="mt-2 flex gap-2">
        {(["ADMIN", "OPERATOR"] as const).map((option) => (
          <button
            className={`rounded-full px-3 py-1 text-sm font-medium transition ${
              role === option
                ? "bg-slate-900 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
            key={option}
            onClick={() => setRole(option)}
            type="button"
          >
            {option === "ADMIN" ? "Administrator" : "Operator"}
          </button>
        ))}
      </div>
      <p className="mt-2 text-xs text-slate-500">
        Panel administracyjny i usuwanie danych wymagają roli administratora.
      </p>
    </div>
  );
}
