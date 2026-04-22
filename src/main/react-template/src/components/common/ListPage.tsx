import { ReactNode } from "react";
import PageHeader from "./PageHeader";
import StatCard from "./StatCard";
import DataTable, { type ColumnDef } from "./DataTable";
import CardView, { type CardItem } from "./CardView";

export interface StatCardData {
  title: string;
  value: string | number;
  description?: string;
  icon: ReactNode;
  valueClassName?: string;
}

export interface ListPageProps<T> {
  // Page configuration
  title: string;
  description: string;
  icon: ReactNode;

  // Data
  data: T[];
  filteredData: T[];

  // Statistics
  statsCards: StatCardData[];

  // Table configuration
  columns: ColumnDef<T>[];

  // CardView configuration
  convertToCardItems: (data: T[]) => CardItem[];

  // Search and filters
  searchTerm: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;

  // View mode
  viewMode: "table" | "cards";
  onViewModeChange: (mode: "table" | "cards") => void;

  // Actions
  headerActions?: ReactNode;

  // Table specific
  onRowClick?: (item: T) => void;
  tableTitle?: string;
  pageSize?: number;
  onPageSizeChange?: (pageSize: number) => void;

  // Cards specific
  cardsTitle?: string;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
  emptyStateIcon?: ReactNode;
  emptyStateAction?: ReactNode;
  cardsPerRow?: number;

  // Optional configurations
  showFilters?: boolean;
  onToggleFilters?: () => void;
  className?: string;
  useGridLayout?: boolean;
  firstFullWidth?: boolean;
}

function ListPage<T extends Record<string, any>>({
  title,
  description,
  icon,
  data,
  filteredData,
  statsCards,
  columns,
  convertToCardItems,
  searchTerm,
  onSearchChange,
  searchPlaceholder = "Buscar...",
  viewMode,
  onViewModeChange,
  headerActions,
  onRowClick,
  tableTitle,
  pageSize = 10,
  onPageSizeChange,
  emptyStateTitle = "Nenhum item encontrado",
  emptyStateDescription = "Não há itens que correspondam aos critérios de busca.",
  emptyStateIcon,
  onToggleFilters,
  className,
  useGridLayout = false,
  firstFullWidth = false,
  cardsPerRow = 1,
}: ListPageProps<T>) {
  return (
    <div className={`w-full space-y-6 ${className || ""}`}>
      {/* Header */}
      <PageHeader
        title={title}
        description={description}
        icon={icon}
        showViewToggle
        viewMode={viewMode}
        onViewModeChange={onViewModeChange}
        onToggleFilters={onToggleFilters}
        actions={headerActions}
      />

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            icon={stat.icon}
            valueClassName={stat.valueClassName}
          />
        ))}
      </div>

      {/* Content */}
      {viewMode === "table" ? (
        <DataTable
          data={data}
          columns={columns}
          title={tableTitle}
          searchable
          searchPlaceholder={searchPlaceholder}
          paginated
          pageSize={pageSize}
          onPageSizeChange={onPageSizeChange}
          onRowClick={onRowClick}
          emptyMessage={emptyStateTitle}
          className="shadow-sm w-full overflow-auto"
        />
      ) : (
        <CardView
          title={tableTitle}
          items={convertToCardItems(filteredData)}
          searchTerm={searchTerm}
          onSearchChange={onSearchChange}
          searchPlaceholder={searchPlaceholder}
          emptyMessage={emptyStateTitle}
          emptyDescription={emptyStateDescription}
          emptyIcon={emptyStateIcon}
          paginated
          pageSize={pageSize}
          onPageSizeChange={onPageSizeChange}
          useGridLayout={useGridLayout}
          firstFullWidth={firstFullWidth}
          cardsPerRow={cardsPerRow}
        />
      )}
    </div>
  );
}

export default ListPage;
