"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Role } from "@/lib/types";

type RoleContextValue = {
  role: Role;
  setRole: (role: Role) => void;
  headers: HeadersInit;
};

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("ADMIN");

  useEffect(() => {
    const savedRole = window.localStorage.getItem("linuxops-role");
    if (savedRole === "ADMIN" || savedRole === "OPERATOR") {
      setRoleState(savedRole);
    }
  }, []);

  const setRole = (nextRole: Role) => {
    setRoleState(nextRole);
    window.localStorage.setItem("linuxops-role", nextRole);
  };

  const value = useMemo(
    () => ({
      role,
      setRole,
      headers: { "x-demo-role": role },
    }),
    [role],
  );

  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const context = useContext(RoleContext);

  if (!context) {
    throw new Error("useRole musi być użyty wewnątrz RoleProvider");
  }

  return context;
}
