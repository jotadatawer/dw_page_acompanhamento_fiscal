import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import { ColumnFilter } from "@tanstack/react-table";
import { ColumnFilterMeta } from "./filterTypes";
import { operatorLabels } from "./filterUtils";

interface Props {
  columnId: string;
  label: string;
  filter: ColumnFilter;
  meta: ColumnFilterMeta;
  onClear: (columnId: string) => void;
}

export function DataTableFilterChip({
  columnId,
  label,
  filter,
  meta,
  onClear,
}: Props) {
  const { op, value } = filter.value as any;
  const renderValue = () => {
    if (meta.filterType === "enum") return (value as string[]).join(", ");
    if (meta.filterType === "boolean")
      return value === null ? "" : value ? "Verdadeiro" : "Falso";
    return String(value ?? "");
  };

  return (
    <Badge variant="secondary" className="flex items-center gap-1">
      <span className="font-medium">{label}</span>
      <span className="text-muted-foreground">
        ({operatorLabels[op]}: {renderValue()})
      </span>
      <button
        type="button"
        onClick={() => onClear(columnId)}
        className="ml-1 rounded hover:bg-muted p-0.5"
        aria-label={`Remover filtro ${label}`}
      >
        <X className="h-3 w-3" />
      </button>
    </Badge>
  );
}
