import { ReactNode, useEffect, useMemo, useRef, useState, useCallback, useDeferredValue } from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
  ColumnDef as TanStackColumnDef,
  SortingState,
  ColumnFiltersState,
  VisibilityState,
  RowSelectionState,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  ChevronUp,
  ChevronDown,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Columns,
  FileDown,
} from "lucide-react";

/* =========================
   Tipos públicos
   ========================= */
export interface ColumnDef<T> {
  key: keyof T | string;
  header: string;
  cell?: (item: T) => ReactNode;
  className?: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string; // "120" | "120px"
}

type Density = "compact" | "normal";

interface DataTableProps<T> {
  data: T[];
  columns: ColumnDef<T>[];

  className?: string;
  emptyMessage?: string;
  loading?: boolean;

  title?: string;
  showHeader?: boolean;

  searchable?: boolean;
  searchPlaceholder?: string;

  paginated?: boolean;
  pageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;

  onRowClick?: (item: T) => void;

  /** Seleção por IDs */
  selectable?: boolean;
  multiselect?: boolean; // default true
  getRowId?: (row: T) => string; // OBRIGATÓRIO quando selectable=true
  selectedRowIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  selectionColumnWidth?: string; // "44px"

  /** Ações à esquerda do header */
  leftActions?: ReactNode[];

  /** Altura da área rolável do corpo */
  bodyMaxHeight?: string;

  /** Densidade visual */
  density?: Density;

  /** Virtualização de linhas */
  virtualized?: boolean;
  estimatedRowHeight?: number; // px

  /** Coloca Colunas/Exportar/Busca no mesmo container dos leftActions */
  controlsOnLeft?: boolean; // default: false
}

/* =========================
   Checkbox com indeterminate (header)
   ========================= */
function IndeterminateCheckbox({
  checked,
  indeterminate,
  onChange,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = Boolean(indeterminate) && !checked;
  }, [indeterminate, checked]);
  return <input ref={ref} type="checkbox" checked={checked} onChange={onChange} />;
}

/* =========================
   Helpers
   ========================= */
const getColHeaderLabel = (c: any) => {
  const h = c.columnDef.header;
  if (typeof h === "string") return h;
  return String(c.id ?? "");
};

/* =========================
   DataTable
   ========================= */
function DataTable<T extends Record<string, any>>({
  data,
  columns,
  className,
  emptyMessage = "Nenhum item encontrado.",
  loading = false,

  title,
  showHeader = true,

  searchable = false,
  searchPlaceholder = "Buscar...",

  paginated = false,
  pageSize = 10,
  onPageSizeChange,

  onRowClick,

  selectable = false,
  multiselect = true,
  getRowId,
  selectedRowIds,
  onSelectionChange,
  selectionColumnWidth = "44px",

  leftActions,
  bodyMaxHeight = "50vh",
  density = "compact",

  virtualized = true,
  estimatedRowHeight = 36,

  controlsOnLeft = false,
}: DataTableProps<T>) {
  if (selectable && !getRowId) {
    console.error("DataTable: 'getRowId' é obrigatório quando 'selectable' é true.");
  }

  /* ===== estado de tabela ===== */
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
  const [globalFilter, setGlobalFilter] = useState("");
  const deferredGlobalFilter = useDeferredValue(globalFilter);

  const [currentPageSize, setCurrentPageSize] = useState<number>(pageSize);
  useEffect(() => setCurrentPageSize(pageSize), [pageSize]);

  /* ===== seleção ===== */
  const [internalRowSelection, setInternalRowSelection] = useState<RowSelectionState>({});
  const rowIdOf = useCallback((row: T, index: number) => (getRowId ? getRowId(row) : String(index)), [getRowId]);

  const controlledRowSelection: RowSelectionState | undefined = useMemo(() => {
    if (!selectable || !selectedRowIds) return undefined;
    const map: RowSelectionState = {};
    for (const id of selectedRowIds) map[id] = true;
    return map;
  }, [selectable, selectedRowIds]);

  const rowSelection: RowSelectionState = controlledRowSelection ?? internalRowSelection;

  /* ===== colunas de dados ===== */
  const dataColumns: TanStackColumnDef<T>[] = useMemo(
    () =>
      columns.map((col) => ({
        id: String(col.key),
        accessorKey: col.key as string,
        header: ({ column }) => {
          const isSortable = col.sortable !== false;
          return (
            <div className={cn("flex items-center space-x-2", col.className)}>
              {isSortable ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn("-ml-3", density === "compact" ? "h-7 px-2" : "h-8")}
                  onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                  <span className={cn("font-medium", density === "compact" ? "text-xs" : "text-sm")}>{col.header}</span>
                  {column.getIsSorted() === "desc" ? (
                    <ChevronDown className={cn("ml-2", density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
                  ) : column.getIsSorted() === "asc" ? (
                    <ChevronUp className={cn("ml-2", density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
                  ) : (
                    <ChevronUp className={cn("ml-2 opacity-0", density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
                  )}
                </Button>
              ) : (
                <span className={cn("font-medium text-slate-700", density === "compact" ? "text-xs" : "text-sm", col.className)}>
                  {col.header}
                </span>
              )}
            </div>
          );
        },
        cell: ({ row }) => {
          const item = row.original as T;
          return (
            <div className={cn(col.className, density === "compact" ? "text-xs" : "text-sm")}>{col.cell ? col.cell(item) : String(item[col.key as keyof T] ?? "")}</div>
          );
        },
        enableSorting: col.sortable !== false,
        enableColumnFilter: col.filterable !== false,
        size: col.width ? parseInt(String(col.width).replace("px", "")) : undefined,
      })),
    [columns, density]
  );

  /* ===== coluna de seleção ===== */
  const selectionColumn: TanStackColumnDef<T> | null = useMemo(() => {
    if (!selectable) return null;
    return {
      id: "__select",
      header: ({ table }) => (
        <div className={cn(density === "compact" ? "px-1" : "px-2")}>
          <IndeterminateCheckbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected()}
            onChange={() => {
              const allSelected = table.getIsAllPageRowsSelected();
              table.toggleAllPageRowsSelected(!allSelected);
            }}
          />
        </div>
      ),
      cell: ({ row }) => (
        <div className={cn(density === "compact" ? "px-1" : "px-2")} onClick={(e) => e.stopPropagation()}>
          <input type="checkbox" checked={row.getIsSelected()} disabled={!row.getCanSelect()} onChange={row.getToggleSelectedHandler()} />
        </div>
      ),
      size: parseInt(String(selectionColumnWidth)) || 44,
      enableSorting: false,
      enableColumnFilter: false,
    };
  }, [selectable, selectionColumnWidth, density]);

  const allColumns = useMemo(() => (selectionColumn ? [selectionColumn, ...dataColumns] : dataColumns), [selectionColumn, dataColumns]);

  /* ===== seleção (sem eco) ===== */
  const handleRowSelectionChange = useCallback(
    (updater: RowSelectionState | ((old: RowSelectionState) => RowSelectionState)) => {
      const prev = rowSelection;
      const next = typeof updater === "function" ? (updater as (o: RowSelectionState) => RowSelectionState)(prev) : updater;
      let final = next;
      if (selectable && !multiselect) {
        const keys = Object.keys(next).filter((k) => next[k]);
        final = keys[0] ? { [keys[0]]: true } : {};
      }
      if (onSelectionChange) {
        const ids = Object.keys(final).filter((k) => final[k]);
        onSelectionChange(ids);
      } else {
        const same = Object.keys(final).length === Object.keys(internalRowSelection).length && Object.keys(final).every((k) => !!final[k] === !!internalRowSelection[k]);
        if (!same) setInternalRowSelection(final);
      }
    },
    [rowSelection, selectable, multiselect, onSelectionChange, internalRowSelection]
  );

  /* ===== tabela ===== */
  const table = useReactTable<T>({
    data,
    columns: allColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    ...(paginated ? { getPaginationRowModel: getPaginationRowModel() } : {}),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onGlobalFilterChange: setGlobalFilter,
    state: { sorting, columnFilters, columnVisibility, globalFilter: deferredGlobalFilter, rowSelection },
    globalFilterFn: "includesString",
    ...(getRowId ? { getRowId: (row, idx) => rowIdOf(row as T, idx) } : {}),
    enableRowSelection: selectable,
    onRowSelectionChange: handleRowSelectionChange,
  });

  useEffect(() => {
    if (paginated) table.setPageSize(currentPageSize);
  }, [table, currentPageSize, paginated]);

  if (loading) {
    return (
      <Card className={cn("shadow-sm border-slate-200/60", className)}>
        <CardContent className="p-6">
          <div className="flex items-center justify-center h-32">
            <div className="text-muted-foreground">Carregando...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  /* ===== headerGroups para colgroup ===== */
  const headerGroup = table.getHeaderGroups()[0];
  const ColGroup = useCallback(
    () => (
      <colgroup>
        {headerGroup.headers.map((header) => (
          <col key={header.id} style={{ width: (header.getSize?.() as number | undefined) || undefined }} />
        ))}
      </colgroup>
    ),
    [headerGroup]
  );

  /* ===== virtualização ===== */
  const scrollParentRef = useRef<HTMLDivElement | null>(null);
  const allRows = table.getRowModel().rows;

  const rowVirtualizer = useVirtualizer({
    count: virtualized ? allRows.length : 0,
    getScrollElement: () => scrollParentRef.current,
    estimateSize: () => estimatedRowHeight,
    overscan: 10,
    getItemKey: (idx) => (allRows[idx]?.id ?? idx),
  });

  const rows = allRows;

  /* ===== helpers: colunas visíveis ===== */
  const visibleLeafColumns = useMemo(() => table.getAllLeafColumns().filter((c) => c.id !== "__select"), [table]);

  /* ===== bloco de controles: Buscar primeiro ===== */
  const Controls = (
    <div className="flex items-end gap-2">
      {/* Buscar primeiro */}
      {searchable && (
        <div className="relative self-end">
          <Search className={cn("absolute left-2 text-slate-400", density === "compact" ? "top-2 h-3.5 w-3.5" : "top-2.5 h-4 w-4")} />
          <Input
            placeholder={searchPlaceholder}
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            className={cn("pl-8", density === "compact" ? "h-8 max-w-[14rem]" : "h-9 max-w-sm")}
          />
        </div>
      )}

      {/* Colunas */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="secondary" className={cn(density === "compact" ? "h-8" : "h-9")}>
            <Columns className={cn("mr-2", density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
            Colunas
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Exibir/Ocultar</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {visibleLeafColumns.map((c) => (
            <DropdownMenuCheckboxItem
              key={c.id}
              checked={c.getIsVisible()}
              onCheckedChange={(v) => table.getColumn(c.id)?.toggleVisibility(!!v)}
              className="capitalize"
            >
              {getColHeaderLabel(c)}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Exportar XLSX */}
      <Button
        variant="secondary"
        onClick={async () => {
          const { utils, writeFile } = await import("xlsx");
          const filteredRows = table.getFilteredRowModel().rows;
          const cols = table.getAllLeafColumns().filter((c) => c.getIsVisible() && c.id !== "__select");
          const dataToExport = filteredRows.map((r) => {
            const out: Record<string, any> = {};
            cols.forEach((c) => {
              out[getColHeaderLabel(c)] = r.getValue(c.id as any);
            });
            return out;
          });
          const ws = utils.json_to_sheet(dataToExport);
          const wb = utils.book_new();
          utils.book_append_sheet(wb, ws, "Dados");
          writeFile(wb, "export.xlsx");
        }}
        className={cn(density === "compact" ? "h-8" : "h-9")}
      >
        <FileDown className={cn("mr-2", density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
        Exportar
      </Button>
    </div>
  );

  return (
    <Card className={cn("shadow-sm border-slate-200/60", className)}>
      {(showHeader && (title || searchable || (leftActions && leftActions.length))) && (
        <CardHeader className={cn("bg-gradient-to-r from-slate-50 to-white border-b border-slate-200/60 rounded-t-xl", density === "compact" ? "py-2" : "py-3")}> 
          {title && (
            <CardTitle className={cn("mb-2 text-slate-900 tracking-tight", density === "compact" ? "text-base" : "text-lg")}>{title}</CardTitle>
          )}

          {/* Linha de ações: mesma linha e alinhado embaixo */}
          <div className={cn(controlsOnLeft ? "justify-start" : "justify-between", "flex items-end gap-2 flex-wrap")}> 
            <div className="flex items-end flex-wrap gap-2 min-w-0">
              {leftActions?.map((node, i) => (
                <div key={i} className="inline-flex self-end">{node}</div>
              ))}
              {controlsOnLeft && <div className="flex items-end gap-2">{Controls}</div>}
            </div>
            {!controlsOnLeft && <div className="flex items-end gap-2">{Controls}</div>}
          </div>
        </CardHeader>
      )}

      <CardContent className="p-0">
        {rows.length === 0 ? (
          <div className="flex items-center justify-center h-32"><div className="text-muted-foreground">{emptyMessage}</div></div>
        ) : (
          <>
            {/* HEADER FIXO */}
            <div className="w-full">
              <Table className={cn("min-w-full table-fixed", density === "compact" ? "text-xs" : "text-sm")}>
                <ColGroup />
                <TableHeader>
                  {table.getHeaderGroups().map((hg) => (
                    <TableRow key={hg.id} className={cn(density === "compact" ? "h-8" : "h-10")}>
                      {hg.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          className={cn("border-b bg-white text-slate-600 align-middle", density === "compact" ? "py-1.5 px-2" : "py-2 px-3", header.column.id === "__select" && "w-[var(--sel-col-w,44px)]")}
                          style={{
                            width: header.getSize(),
                            ...(header.column.id === "__select" ? ({ ["--sel-col-w" as any]: selectionColumnWidth }) : ({})),
                          }}
                        >
                          {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>
              </Table>
            </div>

            {/* BODY ROLÁVEL (virtualizado com spacers) */}
            <div ref={scrollParentRef} className="overflow-auto" style={{ maxHeight: bodyMaxHeight }}>
              <Table className={cn("min-w-full table-fixed", density === "compact" ? "text-xs" : "text-sm")}>
                <ColGroup />
                <TableBody>
                  {virtualized ? (
                    <>
                      {/* Spacer superior */}
                      <TableRow style={{ height: rowVirtualizer.getVirtualItems()[0]?.start ?? 0 }}>
                        <TableCell colSpan={headerGroup.headers.length} className="p-0" />
                      </TableRow>

                      {/* Linhas visíveis */}
                      {rowVirtualizer.getVirtualItems().map((vi) => {
                        const row = rows[vi.index];
                        return (
                          <TableRow
                            key={row.id}
                            data-state={row.getIsSelected() && "selected"}
                            className={cn("transition-colors", (selectable || onRowClick) && "cursor-pointer hover:bg-slate-50", row.getIsSelected() && "bg-amber-50", density === "compact" ? "h-8" : "h-10")}
                            style={{ height: vi.size }}
                            onClick={() => {
                              if (selectable) {
                                const willSelect = !row.getIsSelected();
                                if (multiselect) {
                                  row.toggleSelected(willSelect);
                                } else {
                                  const next = willSelect ? { [row.id]: true } : {};
                                  if (onSelectionChange) {
                                    const ids = Object.keys(next).filter((k) => (next as any)[k]);
                                    onSelectionChange(ids);
                                  } else {
                                    setInternalRowSelection(next);
                                  }
                                }
                              }
                              onRowClick?.(row.original as T);
                            }}
                          >
                            {row.getVisibleCells().map((cell) => (
                              <TableCell key={cell.id} className={cn("align-middle", density === "compact" ? "py-1.5 px-2" : "py-2 px-3")}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                            ))}
                          </TableRow>
                        );
                      })}

                      {/* Spacer inferior */}
                      <TableRow style={{ height: (rowVirtualizer.getTotalSize() - (rowVirtualizer.getVirtualItems()[rowVirtualizer.getVirtualItems().length - 1]?.end ?? 0)) || 0 }}>
                        <TableCell colSpan={headerGroup.headers.length} className="p-0" />
                      </TableRow>
                    </>
                  ) : (
                    // Sem virtualização
                    rows.map((row) => (
                      <TableRow
                        key={row.id}
                        data-state={row.getIsSelected() && "selected"}
                        className={cn("transition-colors", (selectable || onRowClick) && "cursor-pointer hover:bg-slate-50", row.getIsSelected() && "bg-amber-50", density === "compact" ? "h-8" : "h-10")}
                        onClick={() => {
                          if (selectable) {
                            const willSelect = !row.getIsSelected();
                            if (multiselect) {
                              row.toggleSelected(willSelect);
                            } else {
                              const next = willSelect ? { [row.id]: true } : {};
                              if (onSelectionChange) {
                                const ids = Object.keys(next).filter((k) => (next as any)[k]);
                                onSelectionChange(ids);
                              } else {
                                setInternalRowSelection(next);
                              }
                            }
                          }
                          onRowClick?.(row.original as T);
                        }}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell key={cell.id} className={cn("align-middle", density === "compact" ? "py-1.5 px-2" : "py-2 px-3")}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                        ))}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Paginação opcional */}
            {paginated && (
              <div className={cn("flex items-center justify-between space-x-2", density === "compact" ? "p-2" : "p-4")}> 
                <div className={cn("text-muted-foreground", density === "compact" ? "text-xs" : "text-sm")}>
                  {table.getFilteredSelectedRowModel().rows.length} de {table.getFilteredRowModel().rows.length} linha(s) selecionada(s).
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <p className={cn("font-medium", density === "compact" ? "text-xs" : "text-sm")}>Linhas por página</p>
                    <select
                      value={currentPageSize}
                      onChange={(e) => {
                        const newPage = Number(e.target.value);
                        setCurrentPageSize(newPage);
                        table.setPageSize(newPage);
                        onPageSizeChange?.(newPage);
                      }}
                      className={cn("rounded border border-input bg-background px-2 py-1", density === "compact" ? "h-7 w-[80px] text-xs" : "h-8 w-[90px] text-sm")}
                    >
                      {[10, 20, 30, 40, 50, 100, 200].map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Button variant="outline" className={cn("p-0", density === "compact" ? "h-7 w-7" : "h-8 w-8", "hidden lg:flex")} onClick={() => table.setPageIndex(0)} disabled={!table.getCanPreviousPage()}>
                      <span className="sr-only">Primeira página</span>
                      <ChevronsLeft className={cn(density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
                    </Button>
                    <Button variant="outline" className={cn("p-0", density === "compact" ? "h-7 w-7" : "h-8 w-8")} onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
                      <span className="sr-only">Página anterior</span>
                      <ChevronLeft className={cn(density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
                    </Button>
                    <Button variant="outline" className={cn("p-0", density === "compact" ? "h-7 w-7" : "h-8 w-8")} onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
                      <span className="sr-only">Próxima página</span>
                      <ChevronRight className={cn(density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
                    </Button>
                    <Button variant="outline" className={cn("p-0", density === "compact" ? "h-7 w-7" : "h-8 w-8", "hidden lg:flex")} onClick={() => table.setPageIndex(table.getPageCount() - 1)} disabled={!table.getCanNextPage()}>
                      <span className="sr-only">Última página</span>
                      <ChevronsRight className={cn(density === "compact" ? "h-3.5 w-3.5" : "h-4 w-4")} />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default DataTable;
