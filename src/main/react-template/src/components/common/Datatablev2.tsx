// components/common/DataTable.tsx
"use client";

import * as React from "react";
import { ColumnDef, ColumnFiltersState, flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, RowSelectionState, SortingState, useReactTable } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { IconChevronDown, IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight, IconChevronUp, IconLayoutColumns } from "@tabler/icons-react";
import { Table as ShadTable, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DataTableToolbar } from "./datatable/DataTableToolbar";
import { applyFilterFn } from "./datatable/filterUtils";
import { ColumnFilterMeta } from "./datatable/filterTypes";
import { ColumnFilterButton } from "./datatable/DataTableFilters";
import { IconFilter } from "@tabler/icons-react";

export type GenericDataTableProps<TData> = {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  getRowId: (row: TData) => string;
  selectedRowIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  leftActions?: React.ReactNode;
  searchable?: boolean;
  paginated?: boolean;
  pageSize?: number;
  enableColumnFilters?: boolean;
};

export function DataTable<TData>(props: GenericDataTableProps<TData>) {
  const { data, columns, getRowId, selectedRowIds, onSelectionChange, leftActions, searchable = false, paginated = true, pageSize = 50, enableColumnFilters = true } = props;

  const [globalFilter, setGlobalFilter] = React.useState("");
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [pageIndex, setPageIndex] = React.useState(0);
  const [pageSz, setPageSz] = React.useState(pageSize);

  React.useEffect(() => {
    if (!selectedRowIds) return;
    const next: RowSelectionState = {};
    const idSet = new Set(selectedRowIds);
    data.forEach((r, i) => {
      if (idSet.has(getRowId(r))) next[i] = true;
    });
    setRowSelection(next);
  }, [selectedRowIds, data, getRowId]);

  const table = useReactTable({
    data,
    columns: React.useMemo(() => {
      const selectCol: ColumnDef<TData> = {
        id: "_select",
        header: ({ table }) => (
          <div className="flex items-center justify-center">
            <Checkbox checked={table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "indeterminate" : false} onCheckedChange={(v) => table.toggleAllPageRowsSelected(!!v)} aria-label="Selecionar todos" />
          </div>
        ),
        cell: ({ row }) => (
          <div className="flex items-center justify-center">
            <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(!!v)} aria-label="Selecionar linha" />
          </div>
        ),
        enableSorting: false,
        enableHiding: false,
        size: 36,
      };

      const decorated = columns.map((col) => {
        const meta = (col.meta as ColumnFilterMeta | undefined) ?? undefined;
        const filterMeta = meta && "filterType" in meta ? meta : undefined;
        const originalHeader = col.header;
        return {
          ...col,
          filterFn: col.filterFn ?? (filterMeta ? (row: any, columnId: string, filterValue: any) => applyFilterFn(row.getValue(columnId), filterMeta, (filterValue ?? {}).op, (filterValue ?? {}).value) : col.filterFn),
          header: (ctx: any) => {
            const label = typeof col.header === "string" ? col.header : typeof originalHeader === "string" ? originalHeader : String(col.id);

            const columnInstance = ctx?.column;
            const canSort = columnInstance?.getCanSort?.() ?? false;
            const sortState = columnInstance?.getIsSorted?.();
            const headerContent = flexRender(originalHeader ?? col.header, ctx);

            return (
              <div className="flex items-center gap-1">
                {canSort ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 -ml-2"
                    onClick={() => columnInstance.toggleSorting(columnInstance.getIsSorted() === "asc")}
                  >
                    <span className="whitespace-nowrap">{headerContent}</span>
                    {sortState === "desc" ? (
                      <IconChevronDown className="ml-1 h-3.5 w-3.5" />
                    ) : sortState === "asc" ? (
                      <IconChevronUp className="ml-1 h-3.5 w-3.5" />
                    ) : (
                      <IconChevronUp className="ml-1 h-3.5 w-3.5 opacity-0" />
                    )}
                  </Button>
                ) : (
                  <span className="whitespace-nowrap">{headerContent}</span>
                )}
                {filterMeta && columnInstance ? <ColumnFilterButton column={columnInstance as any} label={label} /> : columnInstance?.getIsFiltered?.() && <IconFilter className="h-3.5 w-3.5 text-primary" />}
              </div>
            );
          },
        };
      });

      return [selectCol, ...decorated];
    }, [columns]),
    state: {
      globalFilter,
      columnFilters,
      sorting,
      rowSelection,
      pagination: { pageIndex, pageSize: pageSz },
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: (updater) => {
      const next = typeof updater === "function" ? updater(rowSelection) : updater;
      setRowSelection(next);
      if (onSelectionChange) {
        const ids = Object.keys(next)
          .filter((k) => (next as any)[Number(k)])
          .map((rowIdx) => getRowId(data[Number(rowIdx)]));
        onSelectionChange(ids);
      }
    },
    onGlobalFilterChange: setGlobalFilter,
    onPaginationChange: (updater) => {
      const next = typeof updater === "function" ? updater({ pageIndex, pageSize: pageSz }) : updater;
      setPageIndex(next.pageIndex);
      setPageSz(next.pageSize);
    },
    getRowId: (_row, index) => String(index),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: true,
    globalFilterFn: "auto",
  });

  const rawFilters = table.getState().columnFilters;
  const activeFilters = rawFilters.filter((f) => table.getColumn(f.id)?.columnDef.meta);
  const hasActiveFilters = activeFilters.length > 0;

  // <colgroup> para manter as larguras das colunas alinhadas
  const headerGroup = table.getHeaderGroups()[0];
  const ColGroup = React.useCallback(
    () => (
      <colgroup>
        {headerGroup.headers.map((header) => (
          <col
            key={header.id}
            style={{
              width: (header.getSize?.() as number | undefined) !== undefined ? (header.getSize?.() as number) : undefined,
            }}
          />
        ))}
      </colgroup>
    ),
    [headerGroup]
  );

  const showToolbar = enableColumnFilters || searchable;

  return (
    <div className="flex h-full min-h-0 w-full min-w-0 flex-col gap-3">
      {/* Controles (fora do scroll horizontal) */}
      <div className="flex flex-col gap-2 min-w-0 ">
        <div className={`flex flex-wrap gap-3 min-w-0 ${hasActiveFilters ? "items-start" : "items-end"} justify-end`}>
          {leftActions && <div className="w-full flex-1 min-w-[260px] lg:min-w-0">{leftActions}</div>}

          {showToolbar && (
            <div className="w-full flex-1 min-w-[320px] lg:min-w-0">
              <DataTableToolbar
                table={table}
                globalSearch={searchable}
                onGlobalSearch={setGlobalFilter}
                showFilters={enableColumnFilters}
                extraActions={
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <IconLayoutColumns />
                        Colunas
                        <IconChevronDown />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      {table
                        .getAllLeafColumns()
                        .filter((c) => c.getCanHide() && c.id !== "_select")
                        .map((column) => (
                          <DropdownMenuCheckboxItem key={column.id} className="capitalize" checked={column.getIsVisible()} onCheckedChange={(v) => column.toggleVisibility(!!v)}>
                            {column.id}
                          </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                }
              />
            </div>
          )}
        </div>
      </div>

      {/* ÚNICO contêiner de scroll (x e y) - header sticky dentro da mesma table */}
      <div className="relative flex-1 min-h-0 min-w-0 rounded-md border overflow-hidden">
        <div className="h-full w-full overflow-auto">
          <ShadTable className="min-w-full table-fixed border-separate border-spacing-0">
            <ColGroup />

            {/* Torna o THEAD sticky também (além dos THs) para maior compatibilidade */}
            <TableHeader className="sticky top-0 z-0 bg-background">
              {table.getHeaderGroups().map((hg) => (
                <TableRow key={hg.id} className="bg-background">
                  {hg.headers.map((header) => (
                    <TableHead key={header.id} style={{ width: header.getSize?.() }} className="sticky top-0 z-0 bg-background">
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className={(cell.column.columnDef.meta as any)?.className as string | undefined}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={table.getAllLeafColumns().length} className="h-24 text-center">
                    Sem resultados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </ShadTable>
        </div>
      </div>

      {paginated && (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between px-2">
          <div className="text-muted-foreground hidden md:block text-sm">
            {table.getFilteredSelectedRowModel().rows.length} de {table.getFilteredRowModel().rows.length} linha(s) selecionadas.
          </div>
          <div className="flex w-full md:w-auto items-center gap-3">
            <div className="hidden md:flex items-center gap-2">
              <Label htmlFor="rows-per-page" className="text-sm font-medium">
                Linhas por página
              </Label>
              <Select value={`${table.getState().pagination.pageSize}`} onValueChange={(v) => table.setPageSize(Number(v))}>
                <SelectTrigger size="sm" className="w-20" id="rows-per-page">
                  <SelectValue placeholder={table.getState().pagination.pageSize} />
                </SelectTrigger>
                <SelectContent side="top">
                  {[10, 20, 30, 50, 100].map((ps) => (
                    <SelectItem key={ps} value={`${ps}`}>
                      {ps}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center text-sm font-medium">
              Página {table.getState().pagination.pageIndex + 1} de {table.getPageCount()}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline" className="hidden h-8 w-8 p-0 md:flex" onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
                <span className="sr-only">Primeira página</span>
                <IconChevronsLeft />
              </Button>
              <Button variant="outline" className="h-8 w-8 p-0" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                <span className="sr-only">Página anterior</span>
                <IconChevronLeft />
              </Button>
              <Button variant="outline" className="h-8 w-8 p-0" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                <span className="sr-only">Próxima página</span>
                <IconChevronRight />
              </Button>
              <Button variant="outline" className="hidden h-8 w-8 p-0 md:flex" onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
                <span className="sr-only">Última página</span>
                <IconChevronsRight />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
