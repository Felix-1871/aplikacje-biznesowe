"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRole } from "./role-context";
import { Badge, Card, PrimaryButton } from "./ui";

export type EntityRecord = Record<string, string | number | undefined>;

type Field = {
  name: string;
  label: string;
  type?: "text" | "number" | "date" | "textarea" | "select";
  options?: { label: string; value: string | number }[];
};

type EntityManagerProps = {
  endpoint: string;
  title: string;
  emptyText: string;
  fields: Field[];
  columns: { name: string; label: string }[];
  createLabel: string;
};

export function EntityManager({
  endpoint,
  title,
  emptyText,
  fields,
  columns,
  createLabel,
}: EntityManagerProps) {
  const { headers, role } = useRole();
  const [items, setItems] = useState<EntityRecord[]>([]);
  const [editing, setEditing] = useState<EntityRecord | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const initialValues = useMemo(() => {
    return Object.fromEntries(fields.map((field) => [field.name, ""]));
  }, [fields]);

  const [values, setValues] = useState<EntityRecord>(initialValues);

  async function loadItems() {
    setLoading(true);
    const response = await fetch(endpoint, { headers });
    if (response.ok) {
      setItems(await response.json());
      setMessage("");
    } else {
      const body = await response.json();
      setMessage(body.error ?? "Nie udało się pobrać danych");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [endpoint, role]);

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  function startEdit(item: EntityRecord) {
    setEditing(item);
    setValues(
      Object.fromEntries(
        fields.map((field) => [field.name, item[field.name]?.toString() ?? ""]),
      ),
    );
  }

  function resetForm() {
    setEditing(null);
    setValues(initialValues);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = editing?.id ? `${endpoint}/${editing.id}` : endpoint;
    const response = await fetch(url, {
      method: editing?.id ? "PUT" : "POST",
      headers: {
        "content-type": "application/json",
        ...headers,
      },
      body: JSON.stringify(values),
    });

    const body = await response.json();
    if (!response.ok) {
      setMessage(body.error ?? "Nie udało się zapisać danych");
      return;
    }

    setMessage(editing ? "Zaktualizowano rekord" : "Dodano rekord");
    resetForm();
    await loadItems();
  }

  async function remove(item: EntityRecord) {
    const response = await fetch(`${endpoint}/${item.id}`, {
      method: "DELETE",
      headers,
    });
    const body = await response.json();
    if (!response.ok) {
      setMessage(body.error ?? "Nie udało się usunąć rekordu");
      return;
    }

    setMessage("Usunięto rekord");
    await loadItems();
  }

  return (
    <div className="grid gap-6">
      <Card>
        <div className="mb-4 flex items-center justify-between gap-4">
          <h3 className="text-xl font-bold">{title}</h3>
          <Badge>{role === "ADMIN" ? "pełne uprawnienia" : "tryb operatora"}</Badge>
        </div>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={submit}>
          {fields.map((field) => (
            <label className={field.type === "textarea" ? "md:col-span-2" : ""} key={field.name}>
              {field.label}
              {field.type === "textarea" ? (
                <textarea
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                  rows={3}
                  value={values[field.name] ?? ""}
                />
              ) : field.type === "select" ? (
                <select
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                  value={values[field.name] ?? ""}
                >
                  <option value="">Wybierz</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  onChange={(event) =>
                    setValues((current) => ({
                      ...current,
                      [field.name]: event.target.value,
                    }))
                  }
                  type={field.type ?? "text"}
                  value={values[field.name] ?? ""}
                />
              )}
            </label>
          ))}
          <div className="flex items-end gap-3 md:col-span-2">
            <PrimaryButton type="submit">
              {editing ? "Zapisz zmiany" : createLabel}
            </PrimaryButton>
            {editing ? (
              <button
                className="rounded-xl bg-slate-100 px-4 py-2 font-semibold text-slate-700"
                onClick={resetForm}
                type="button"
              >
                Anuluj edycję
              </button>
            ) : null}
          </div>
        </form>
        {message ? <p className="mt-4 text-sm font-semibold text-cyan-800">{message}</p> : null}
      </Card>

      <Card>
        {loading ? (
          <p>Ładowanie danych...</p>
        ) : items.length === 0 ? (
          <p>{emptyText}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  {columns.map((column) => (
                    <th className="py-3 pr-4" key={column.name}>
                      {column.label}
                    </th>
                  ))}
                  <th className="py-3">Akcje</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr className="border-b border-slate-100" key={item.id}>
                    {columns.map((column) => (
                      <td className="py-3 pr-4" key={column.name}>
                        {item[column.name]}
                      </td>
                    ))}
                    <td className="flex gap-2 py-3">
                      <button
                        className="rounded-lg bg-slate-100 px-3 py-1 font-semibold"
                        onClick={() => startEdit(item)}
                        type="button"
                      >
                        Edytuj
                      </button>
                      <button
                        className="rounded-lg bg-rose-50 px-3 py-1 font-semibold text-rose-700"
                        onClick={() => remove(item)}
                        type="button"
                      >
                        Usuń
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
