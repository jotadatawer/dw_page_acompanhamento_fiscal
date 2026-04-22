// pages/minhas-solicitacoes/minhas-solicitacoes.store.ts
import { create } from "zustand";

import { ColumnDef } from "@/components/common";
import { FiscalGrid } from "../transform/schema";

// id pode vir do backend (ex.: cardId) — mantenho opcional
export type NFE = {
  CHAVE_ACESSO: string;
  TIPODOC: string;
  VALOR: string;
  CFOP: string;
  NUMERO: string;
  SERIE: string;
  CNPJ_EMITENTE: string;
  CNPJ_DESTINATARIO: string;
  DATAEMISSAO: string;
  NATOP: string;
  NOME_EMITENTE: string;
  NOME_DESTINATARIO: string;
  IDMOV: string;
  IDFLUIG: string;
};

export type Filtro = {
  datainicial: string;
  datafinal: string;
  tipo?: string;
  tipoProcesso?: string;
  termo?: string;
  chaveacesso?: string;

};

type ViewMode = "table" | "cards";

type State = {
  items: FiscalGrid[];
  search: string;
  viewMode: ViewMode;
  columns: ColumnDef<FiscalGrid>[];
  selectedItem: FiscalGrid[];

  filtro: Filtro;
  openFiltro: boolean;

  // actions
  setItems: (rows: FiscalGrid[]) => void;
  setFiltro: (rows: Filtro) => void;

  setOpenFiltro: (v: boolean) => void;
  setSelectedItem: (rows: FiscalGrid[]) => void;

  addItem: (row: FiscalGrid) => void;
  removeItem: (id: FiscalGrid["processNumber"]) => void;
  setSearch: (s: string) => void;
  setViewMode: (m: ViewMode) => void;
  setColumns: (cols: ColumnDef<FiscalGrid>[]) => void;
};

const DATE30 = new Date(new Date().setDate(-30));

export const useSolicitacoesFiscaisStore = create<State>((set, get) => ({
  items: [],
  produtos: [],

  selectedItem: [],
  search: "",
  viewMode: "cards",
  columns: [],

  filtro: {
    tipoProcesso: "entrada_de_nota_fiscal_material_xml",
    tipo: "OPEN",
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
      items: s.items.filter((it) => String(it.processNumber) !== String(id)),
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
