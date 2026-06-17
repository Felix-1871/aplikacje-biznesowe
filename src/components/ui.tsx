import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-slate-950">{title}</h2>
      <p className="mt-2 max-w-3xl text-slate-600">{description}</p>
    </div>
  );
}

export function Card({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {children}
    </div>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800">
      {children}
    </span>
  );
}

export function PrimaryButton({
  children,
  type = "button",
}: {
  children: ReactNode;
  type?: "button" | "submit";
}) {
  return (
    <button
      className="rounded-xl bg-cyan-700 px-4 py-2 font-semibold text-white transition hover:bg-cyan-800"
      type={type}
    >
      {children}
    </button>
  );
}
