// pages/minhas-solicitacoes/minhas-solicitacoes.store.ts
import { create } from "zustand";

import { ColumnDef } from "@/components/common";
import { NFE, Filtro } from "../transform/schema";


type ViewMode = "table" | "cards";

type State = {
  items: NFE[];
  search: string;
  viewMode: ViewMode;
  columns: ColumnDef<NFE>[];
  selectedItem: NFE[];

  filtro: Filtro;
  openFiltro: boolean;

  // actions
  setItems: (rows: NFE[]) => void;
  setFiltro: (rows: Filtro) => void;

  setOpenFiltro: (v: boolean) => void;
  setSelectedItem: (rows: NFE[]) => void;

  addItem: (row: NFE) => void;
  removeItem: (id: NFE["CHAVE_ACESSO"]) => void;
  setSearch: (s: string) => void;
  setViewMode: (m: ViewMode) => void;
  setColumns: (cols: ColumnDef<NFE>[]) => void;
};

const DATE30 = new Date(new Date().setDate(-30));

export const useNotasStore = create<State>((set, get) => ({
  items: [],
  produtos: [],

  selectedItem: [],
  search: "",
  viewMode: "cards",
  columns: [],

  filtro: {
    datainicial: DATE30.toISOString().split("T")[0],
    datafinal: new Date().toISOString().split("T")[0],
  },
  openFiltro: false,
  setOpenFiltro: (openFiltro) => set({ openFiltro: openFiltro }),

  setItems: (rows) => set({ items: rows }),

  setFiltro: (filtro) => set({ filtro: filtro }),

  setSelectedItem: (rows) => set({ selectedItem: rows }),

  addItem: (row) => set((s) => ({ items: [row, ...s.items] })),
  removeItem: (id) =>
    set((s) => ({
      items: s.items.filter((it) => String(it.CHAVE_ACESSO) !== String(id)),
    })),
  setSearch: (s) => set({ search: s }),
  setViewMode: (m) => set({ viewMode: m }),
  setColumns: (cols) => set({ columns: cols }),
}));

// ---------- helpers p/ filtro ----------
const norm = (v: unknown) =>
  (v ?? "")
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");

export function getFilteredItems(state: State) {
  const term = norm(state.search.trim());
  if (!term) return state.items;

  const searchableKeys = (state.columns ?? []).map((c) => c.key).filter((k): k is string => typeof k === "string" && k !== "actions");

  return state.items.filter((row) => searchableKeys.some((key) => norm((row as any)[key]).includes(term)));
}
