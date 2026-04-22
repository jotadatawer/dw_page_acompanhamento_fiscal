// components/common/datatable/DataTableToolbar.tsx
"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { DataTableFilters } from "./DataTableFilters";
import { DataTableFilterChip } from "./DataTableFilterChip";
import { ColumnFilter, Table } from "@tanstack/react-table";
import { XCircle } from "lucide-react";

interface Props<TData> {
  table: Table<TData>;
  globalSearch?: boolean;
  onGlobalSearch?: (value: string) => void;
  showFilters?: boolean;
  extraActions?: React.ReactNode; // 👈 novo
}

export function DataTableToolbar<TData>({
  table,
  globalSearch = true,
  onGlobalSearch,
  showFilters = true,
  extraActions,
}: Props<TData>) {
  const columns = table
    .getAllLeafColumns()
    .filter((c) => c.getCanFilter() && c.id !== "_select");

  const filters = table.getState().columnFilters;
  const activeFilters = filters.filter((f) =>
    table.getColumn(f.id)?.columnDef.meta
  );

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end gap-2 justify-end w-full">
        {globalSearch && (
          <Input
            placeholder="Buscar..."
            className="h-9 w-[220px]"
            value={table.getState().globalFilter ?? ""}
            onChange={(e) => {
              table.setGlobalFilter(e.target.value);
              onGlobalSearch?.(e.target.value);
            }}
          />
        )}

        {showFilters && (
          <>
            <DataTableFilters
              columns={columns as any}
              activeFilters={activeFilters as any}
              activeCount={activeFilters.length}
              onSetFilter={(id, next) =>
                table.getColumn(id)?.setFilterValue(next)
              }
              onClearAll={() => table.resetColumnFilters()}
              onClearFilter={(id) =>
                table.getColumn(id)?.setFilterValue(undefined)
              }
            />

            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={() => {
                table.resetColumnFilters();
                table.setGlobalFilter("");
              }}
            >
              <XCircle className="h-4 w-4" />
              Limpar filtros
            </Button>

            {/* 👇 Colunas (ou qualquer outra ação extra) logo depois de Limpar filtros */}
            {extraActions && (
              <div className="flex items-center">
                {extraActions}
              </div>
            )}
          </>
        )}
      </div>

      {showFilters && activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-1 justify-end">
          {activeFilters.map((f) => {
            const col = table.getColumn(f.id);
            const meta = col?.columnDef.meta as any;

            return col && meta ? (
              <DataTableFilterChip
                key={f.id}
                columnId={f.id}
                label={String(
                  col.columnDef.accessorKey ?? f.id
                )}
                filter={f as ColumnFilter}
                meta={meta}
                onClear={(id) =>
                  table.getColumn(id)?.setFilterValue(undefined)
                }
              />
            ) : null;
          })}
        </div>
      )}
    </div>
  );
}
