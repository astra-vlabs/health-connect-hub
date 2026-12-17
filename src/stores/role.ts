import { create } from "zustand";

export type Role = "patient" | "professional";

type RoleStore = {
  role: Role;
  setRole: (r: Role) => void;
  toggle: () => void;
};

export const useRoleStore = create<RoleStore>((set, get) => ({
  role: "patient",
  setRole: (role) => set({ role }),
  toggle: () => set({ role: get().role === "patient" ? "professional" : "patient" }),
}));
