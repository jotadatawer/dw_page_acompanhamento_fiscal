import { ColumnFilter } from "@tanstack/react-table";
import {
  BooleanOperator,
  ColumnFilterMeta,
  ColumnFilterOperator,
  EnumOperator,
  FilterType,
  TextOperator,
  NumberOperator,
} from "./filterTypes";

export const defaultOperators: Record<FilterType, ColumnFilterOperator[]> = {
  text: ["contains", "startsWith", "endsWith", "equals", "notEquals"],
  number: ["eq", "neq", "gt", "gte", "lt", "lte"],
  boolean: ["isTrue", "isFalse"],
  enum: ["in", "notIn"],
};

export const operatorLabels: Record<ColumnFilterOperator, string> = {
  contains: "Contém",
  startsWith: "Começa com",
  endsWith: "Termina com",
  equals: "Igual a",
  notEquals: "Diferente de",
  eq: "Igual a",
  neq: "Diferente de",
  gt: "Maior que",
  gte: "Maior ou igual",
  lt: "Menor que",
  lte: "Menor ou igual",
  isTrue: "É verdadeiro",
  isFalse: "É falso",
  in: "Está em",
  notIn: "Não está em",
};

const normalizeNumber = (value: unknown): number | null => {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (value == null) return null;
  const asString = String(value).trim();
  if (!asString) return null;
  // Remove qualquer caractere que não seja dígito, vírgula ou ponto.
  let cleaned = asString.replace(/[^\d.,-]/g, "");
  const hasComma = cleaned.includes(",");
  const hasDot = cleaned.includes(".");
  if (hasComma && hasDot) {
    // caso "1.234,56"
    cleaned = cleaned.replace(/\./g, "").replace(",", ".");
  } else if (hasComma && !hasDot) {
    cleaned = cleaned.replace(",", ".");
  }
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
};

const safeLower = (v: unknown) =>
  typeof v === "string" ? v.toLowerCase() : String(v ?? "").toLowerCase();

export function applyFilterFn(
  rowValue: any,
  meta: ColumnFilterMeta,
  op: ColumnFilterOperator,
  value: any
): boolean {
  if (meta.filterType === "text") {
    const rv = safeLower(rowValue);
    const val = safeLower(value);
    const o = op as TextOperator;
    if (!val) return true;
    switch (o) {
      case "contains":
        return rv.includes(val);
      case "startsWith":
        return rv.startsWith(val);
      case "endsWith":
        return rv.endsWith(val);
      case "equals":
        return rv === val;
      case "notEquals":
        return rv !== val;
      default:
        return true;
    }
  }

  if (meta.filterType === "number") {
    const num = normalizeNumber(rowValue);
    const cmp = normalizeNumber(value);
    if (cmp === null || num === null) return true;
    const o = op as NumberOperator;
    switch (o) {
      case "eq":
        return num === cmp;
      case "neq":
        return num !== cmp;
      case "gt":
        return num > cmp;
      case "gte":
        return num >= cmp;
      case "lt":
        return num < cmp;
      case "lte":
        return num <= cmp;
      default:
        return true;
    }
  }

  if (meta.filterType === "boolean") {
    if (value === null) return true;
    const boolVal = Boolean(rowValue);
    const o = op as BooleanOperator;
    return o === "isTrue" ? boolVal === true : boolVal === false;
  }

  if (meta.filterType === "enum") {
    const list = Array.isArray(value) ? value : [];
    if (!list.length) return true;
    const rv = String(rowValue ?? "");
    const o = op as EnumOperator;
    const has = list.includes(rv);
    return o === "in" ? has : !has;
  }

  return true;
}

export const filterFns = {
  meta: (row: any, columnId: string, filterValue: ColumnFilter) => {
    const column = row?.table?.getColumn(columnId);
    const meta =
      (column?.columnDef?.meta as ColumnFilterMeta | undefined) ?? undefined;
    if (!meta) return true;
    const { op, value } = (filterValue as any)?.value ?? {};
    if (!op) return true;
    return applyFilterFn(row.getValue(columnId), meta, op, value);
  },
};

export function buildDefaultFilterValue(meta: ColumnFilterMeta): any {
  switch (meta.filterType) {
    case "text":
      return { op: meta.operators?.[0] ?? defaultOperators.text[0], value: "" };
    case "number":
      return {
        op: meta.operators?.[0] ?? defaultOperators.number[0],
        value: "",
      };
    case "boolean":
      return {
        op: meta.operators?.[0] ?? defaultOperators.boolean[0],
        value: null,
      };
    case "enum":
      return {
        op: meta.operators?.[0] ?? defaultOperators.enum[0],
        value: [] as string[],
      };
    default:
      return {};
  }
}
