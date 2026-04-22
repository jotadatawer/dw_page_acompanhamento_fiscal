import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  showFilters?: boolean;
  additionalFilters?: ReactNode;
  className?: string;
}

const SearchBar = ({
  searchTerm,
  onSearchChange,
  placeholder = "Buscar...",
  showFilters = false,
  additionalFilters,
  className
}: SearchBarProps) => {
  if (!showFilters) return null;

  return (
    <Card className={className}>
      <CardContent className="pt-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
          {additionalFilters && (
            <>
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filtros
              </Button>
              {additionalFilters}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SearchBar;