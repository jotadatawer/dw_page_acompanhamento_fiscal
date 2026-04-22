import { Column, ColumnFilter } from "@tanstack/react-table";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Filter } from "lucide-react";
import { defaultOperators, operatorLabels, buildDefaultFilterValue } from "./filterUtils";
import { ColumnFilterMeta, ColumnFilterOperator } from "./filterTypes";
import * as React from "react";

type FilterableColumn = Column<any, unknown> & {
  columnDef: { meta?: ColumnFilterMeta; header?: React.ReactNode, accessorKey: string };
};

type ControlProps = {
  column: FilterableColumn;
  meta: ColumnFilterMeta;
  onSetFilter: (next: any) => void;
};

function ColumnFilterControl({ column, meta, onSetFilter }: ControlProps) {
  const current = (column.getFilterValue() as any) ?? buildDefaultFilterValue(meta);
  const ops = meta.operators ?? defaultOperators[meta.filterType];
  const handleOp = (op: ColumnFilterOperator) => onSetFilter({ ...current, op });
  const handleVal = (val: any) => onSetFilter({ ...current, value: val });

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-[1.1fr_0.9fr] gap-2">
        {meta.filterType === "text" && <Input value={current.value ?? ""} onChange={(e) => handleVal(e.target.value)} placeholder={meta.placeholder ?? "Buscar..."} className="h-9" />}
        {meta.filterType === "number" && <Input type="number" value={current.value ?? ""} onChange={(e) => handleVal(e.target.value)} placeholder={meta.placeholder ?? "0"} className="h-9" />}
        {meta.filterType === "boolean" && (
          <Select value={current.value === null ? "" : current.value ? "true" : "false"} onValueChange={(v) => handleVal(v === "" ? null : v === "true")}>
            <SelectTrigger className="h-9">
              <SelectValue placeholder="Todos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todos</SelectItem>
              <SelectItem value="true">Verdadeiro</SelectItem>
              <SelectItem value="false">Falso</SelectItem>
            </SelectContent>
          </Select>
        )}
        {meta.filterType === "enum" && (
          <Select value={(current.value as string[])?.[0] ?? ""} onValueChange={(v) => handleVal(v ? [v] : [])}>
            <SelectTrigger className="h-9">
              <SelectValue placeholder={meta.placeholder ?? "Selecione"} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Todos</SelectItem>
              {meta.options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Select value={current.op as string} onValueChange={(v) => handleOp(v as ColumnFilterOperator)}>
          <SelectTrigger className="h-9">
            <SelectValue placeholder="Operador" />
          </SelectTrigger>
          <SelectContent>
            {ops.map((op) => (
              <SelectItem key={op} value={op}>
                {operatorLabels[op]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

interface FiltersProps {
  columns: FilterableColumn[];
  activeFilters: ColumnFilter[];
  activeCount: number;
  onSetFilter: (columnId: string, next: any) => void;
  onClearAll: () => void;
  onClearFilter: (columnId: string) => void;
  onEnsureFilter?: (columnId: string) => void;
}

export function DataTableFilters({
  columns,
  activeFilters,
  activeCount,
  onSetFilter,
  onClearAll,
  onClearFilter,
  onEnsureFilter,
}: FiltersProps) {
  const filterable = columns.filter((c) => !!(c.columnDef.meta && (c.columnDef.meta as any).filterType));
  const [selectedId, setSelectedId] = React.useState<string>(filterable[0]?.id ? String(filterable[0].id) : "");

  React.useEffect(() => {
    const hasSelected =
      selectedId && filterable.some((c) => String(c.id) === String(selectedId));
    if (!hasSelected) {
      const fromActive = activeFilters[0]?.id;
      if (fromActive) {
        setSelectedId(String(fromActive));
        return;
      }
      if (filterable[0]?.id) setSelectedId(String(filterable[0].id));
    }
  }, [activeFilters, filterable, selectedId]);

  const selected = filterable.find(
    (c) => String(c.id) === selectedId
  );

  const activeList = React.useMemo(() => {
    return activeFilters
      .map((f) => {
        const col = columns.find((c) => c.id === f.id);
        const meta = col?.columnDef.meta as ColumnFilterMeta | undefined;
        if (!col || !meta || !(meta as any).filterType) return null;
        const { op, value } = (f.value ?? {}) as any;
        const renderValue = () => {
          if (meta.filterType === "enum") return (value as string[])?.join(", ");
          if (meta.filterType === "boolean") return value === null ? "" : value ? "Verdadeiro" : "Falso";
          return String(value ?? "");
        };
        return {
          id: f.id,
          label: String(col.columnDef.accessorKey ?? col.id),
          op,
          valueLabel: renderValue(),
        };
      })
      .filter(Boolean) as { id: string; label: string; op: string; valueLabel: string }[];
  }, [activeFilters, columns]);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          Filtros{" "}
          {activeCount ? (
            <Badge variant="secondary" className="ml-1 px-1">
              {activeCount}
            </Badge>
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[360px] p-0" align="end">
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="text-sm font-medium">Filtros por coluna</div>
          <Button variant="ghost" size="sm" onClick={onClearAll}>
            Limpar
          </Button>
        </div>
        <div className="space-y-3 px-4 py-3">
          {activeList.length > 0 && (
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-muted-foreground">Filtros ativos</Label>
              <div className="space-y-2">
                {activeList.map((f) => (
                  <div key={f.id} className="flex items-center justify-between rounded-md border px-2 py-1.5">
                    <div className="text-sm">
                      <span className="font-semibold">{f.label}</span>{" "}
                      <span className="text-muted-foreground">
                        ({operatorLabels[f.op as any]}: {f.valueLabel || "%”"})
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <Button size="sm" variant="ghost" onClick={() => setSelectedId(f.id)}>
                        Editar
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => onClearFilter(f.id)}>
                        Limpar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="space-y-1">
            <Label className="text-xs font-semibold text-muted-foreground">Selecione a coluna</Label>
            <div className="flex gap-2 items-center">
              <Select value={selectedId} onValueChange={(v) => {setSelectedId(String(v)); console.log(v)}}>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Escolha a coluna" />
                </SelectTrigger>
                <SelectContent>
                  {filterable.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>
                      {String(c.columnDef.accessorKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="secondary"
                size="sm"
                className="h-9 px-3"
                onClick={() => {
                  if (!selectedId) return;
                  const col = filterable.find((c) => String(c.id) === selectedId);
                  const meta = col?.columnDef.meta as ColumnFilterMeta | undefined;
                  if (col && meta && (meta as any).filterType) {
                    const next = buildDefaultFilterValue(meta);
                    onSetFilter(selectedId, next);
                    onEnsureFilter?.(selectedId);
                  }
                }}
              >
                + Filtro
              </Button>
            </div>
          </div>

          <ScrollArea className="max-h-72">
            <div className="space-y-3 pr-1">
              {selected && selected.columnDef.meta ? (
                <>
                  <Label className="text-sm font-semibold">{String(selected.columnDef.accessorKey ?? selected.id)}</Label>
                  <ColumnFilterControl column={selected} meta={selected.columnDef.meta} onSetFilter={(next) => onSetFilter(selected.id, next)} />
                </>
              ) : (
                <div className="text-sm text-muted-foreground">Nenhuma coluna selecionada.</div>
              )}
            </div>
          </ScrollArea>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// BotÃ£o por coluna (no header) para abrir apenas o filtro daquela coluna
export function ColumnFilterButton({ column, label }: { column: FilterableColumn; label: string }) {
  const meta = column.columnDef.meta as ColumnFilterMeta | undefined;
  if (!meta || !(meta as any).filterType) return null;

  const title = label || String(column.id);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="h-7 w-7" title={`Filtrar ${title}`} onClick={(e) => e.stopPropagation()}>
          <Filter className="h-3.5 w-3.5" strokeWidth={column.getIsFiltered() ? 2.5 : 2} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-3" align="start">
        <div className="space-y-2">
          <div className="text-sm font-semibold">{String(column.columnDef.accessorKey ?? "")}</div>
          <ColumnFilterControl column={column} meta={meta} onSetFilter={(next) => column.setFilterValue(next)} />
          <div className="flex justify-end">
            <Button variant="ghost" size="sm" onClick={() => column.setFilterValue(undefined)}>
              Limpar
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

