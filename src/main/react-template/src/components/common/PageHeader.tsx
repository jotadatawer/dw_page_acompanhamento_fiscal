import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Filter, LayoutGrid, List } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  actions?: ReactNode;
  showViewToggle?: boolean;
  viewMode?: "table" | "cards";
  onViewModeChange?: (mode: "table" | "cards") => void;
  showFilters?: boolean;
  onToggleFilters?: () => void;
}

const PageHeader = ({
  title,
  description,
  icon,
  actions,
  showViewToggle = false,
  viewMode = "table",
  onViewModeChange,
  onToggleFilters
}: PageHeaderProps) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          {icon}
          {title}
        </h1>
        {description && (
          <p className="text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="flex gap-2">
        {onToggleFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={onToggleFilters}
            className="px-3"
          >
            <Filter className="h-4 w-4" />
          </Button>
        )}
        {showViewToggle && onViewModeChange && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewModeChange(viewMode === "table" ? "cards" : "table")}
            className="px-3"
          >
            {viewMode === "table" ? <LayoutGrid className="h-4 w-4" /> : <List className="h-4 w-4" />}
          </Button>
        )}
        {actions}
      </div>
    </div>
  );
};

export default PageHeader;