import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  MoreVertical,
  Search,
} from "lucide-react";
import React, { useMemo, useState } from "react";
import StatusBadge from "./StatusBadge";

export interface CardField {
  icon?: React.ReactNode;
  label: string;
  value: string | React.ReactNode;
  className?: string;
}

export interface CardAction {
  label: string;
  onClick: () => void;
  variant?: "default" | "destructive";
  icon?: React.ReactNode;
}

export interface CardItem {
  id: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  fields: CardField[];
  value?: {
    amount: string;
    icon?: React.ReactNode;
    className?: string;
  };
  status?: string;
  actions?: CardAction[];
  description?: string;
  badges?: Array<{
    content: string | React.ReactNode;
    className?: string;
  }>;
}

export interface CardViewProps {
  title: string;
  items: CardItem[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  emptyMessage?: string;
  emptyDescription?: string;
  emptyIcon?: React.ReactNode;
  className?: string;
  paginated?: boolean;
  pageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;
  useGridLayout?: boolean;
  firstFullWidth?: boolean;
  cardsPerRow?: number;
}

const CardView: React.FC<CardViewProps> = ({
  title,
  items,
  searchTerm,
  onSearchChange,
  searchPlaceholder = "Buscar...",
  emptyMessage = "Nenhum item encontrado",
  emptyDescription = "Tente ajustar os filtros de busca",
  emptyIcon,
  className = "",
  paginated = false,
  pageSize = 12,
  onPageSizeChange,
  useGridLayout = false,
  firstFullWidth = false,
  cardsPerRow = 1,
}) => {
  const [currentPage, setCurrentPage] = useState(0);

  // Calculate pagination
  const paginatedItems = useMemo(() => {
    if (!paginated) return items;

    const startIndex = currentPage * pageSize;
    const endIndex = startIndex + pageSize;
    return items.slice(startIndex, endIndex);
  }, [items, currentPage, pageSize, paginated]);

  const totalPages = Math.ceil(items.length / pageSize);
  const canPreviousPage = currentPage > 0;
  const canNextPage = currentPage < totalPages - 1;

  const goToFirstPage = () => setCurrentPage(0);
  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(0, prev - 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1));
  const goToLastPage = () => setCurrentPage(totalPages - 1);

  // Reset to first page when items change
  React.useEffect(() => {
    setCurrentPage(0);
  }, [items.length]);
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <h2 className="text-lg font-semibold">{title}</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 w-64"
            />
          </div>
          <p className="text-sm text-muted-foreground whitespace-nowrap">
            {items.length} {items.length === 1 ? "item" : "itens"}
          </p>
        </div>
      </div>

      <div className={`grid gap-6 ${
        cardsPerRow === 1 ? "grid-cols-1" :
        cardsPerRow === 2 ? "grid-cols-1 md:grid-cols-2" :
        cardsPerRow === 3 ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" :
        cardsPerRow === 4 ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" :
        `grid-cols-${Math.min(cardsPerRow, 6)}`
      }`}>
        {paginatedItems.map((item) => (
          <Card
            key={item.id}
            className="hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    {item.icon && item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-sm font-medium">
                      {item.title}
                    </CardTitle>
                    {item.subtitle && (
                      <CardDescription className="text-xs">
                        {item.subtitle}
                      </CardDescription>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {item.badges && (
                    <div className="flex flex-col gap-1">
                      {item.badges.map((badge, index) => (
                        <div key={index} className={badge.className}>
                          {badge.content}
                        </div>
                      ))}
                    </div>
                  )}
                  {item.actions && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {item.actions.map((action, index) => (
                          <DropdownMenuItem
                            key={index}
                            onClick={action.onClick}
                            className={
                              action.variant === "destructive"
                                ? "text-destructive"
                                : ""
                            }
                          >
                            <span className="flex items-center gap-2">
                              {action.icon}
                              {action.label}
                            </span>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div
                className={
                  useGridLayout ? "grid grid-cols-2 gap-2" : "space-y-2"
                }
              >
                {item.fields.map((field, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-2 text-sm ${useGridLayout && firstFullWidth && index === 0
                        ? "col-span-2"
                        : ""
                      }`}
                  >
                    {field.icon && field.icon}
                    <span className="text-muted-foreground">
                      {field.label}:
                    </span>
                    <span
                      className={`font-medium truncate ${field.className || ""
                        }`}
                    >
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>

              {item.value && (
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-2">
                    {item.value.icon && item.value.icon}
                    <span
                      className={`font-semibold ${item.value.className ||
                        "text-green-600 dark:text-green-400"
                        }`}
                    >
                      {item.value.amount}
                    </span>
                  </div>

                  {item.status && <StatusBadge status={item.status} />}
                </div>
              )}

              {item.description && (
                <div className="pt-2">
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center py-12">
          {emptyIcon && (
            <div className="h-12 w-12 text-muted-foreground mx-auto mb-4">
              {emptyIcon}
            </div>
          )}
          <h3 className="text-lg font-medium text-muted-foreground mb-2">
            {emptyMessage}
          </h3>
          <p className="text-sm text-muted-foreground">
            {searchTerm ? emptyDescription : "Não há itens cadastrados"}
          </p>
        </div>
      )}

      {/* Pagination Controls */}
      {paginated && items.length > 0 && (
        <div className="flex items-center justify-between space-x-2 py-4">
          <div className="flex-1 text-sm text-muted-foreground">
            Mostrando {currentPage * pageSize + 1} a{" "}
            {Math.min((currentPage + 1) * pageSize, items.length)} de{" "}
            {items.length} {items.length === 1 ? "item" : "itens"}
          </div>
          <div className="flex items-center space-x-6 lg:space-x-8">
            <div className="flex items-center space-x-2">
              <p className="text-sm font-medium">Itens por página</p>
              <select
                value={pageSize}
                onChange={(e) => {
                  const newPageSize = Number(e.target.value);
                  setCurrentPage(0); // Reset to first page when changing page size
                  if (onPageSizeChange) {
                    onPageSizeChange(newPageSize);
                  }
                }}
                className="h-8 w-[70px] rounded border border-input bg-background px-3 py-1 text-sm"
              >
                {[6, 12, 18, 24, 30].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={goToFirstPage}
                disabled={!canPreviousPage}
              >
                <span className="sr-only">Ir para primeira página</span>
                <ChevronsLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={goToPreviousPage}
                disabled={!canPreviousPage}
              >
                <span className="sr-only">Ir para página anterior</span>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center justify-center text-sm font-medium">
                Página {currentPage + 1} de {totalPages}
              </div>
              <Button
                variant="outline"
                className="h-8 w-8 p-0"
                onClick={goToNextPage}
                disabled={!canNextPage}
              >
                <span className="sr-only">Ir para próxima página</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={goToLastPage}
                disabled={!canNextPage}
              >
                <span className="sr-only">Ir para última página</span>
                <ChevronsRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CardView;
