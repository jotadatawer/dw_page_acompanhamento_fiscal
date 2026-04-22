import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowDown, ArrowUp, Ban, CheckCircle, ChevronLeft, ChevronRight, Loader2, Search, X } from "lucide-react";
import { ReactNode, useEffect, useMemo, useState, useRef } from "react";

export interface SearchField {
    key: string;
    label: string;
    placeholder?: string;
}

export interface SortField {
    key: string;
    label: string;
}

export type CustomFilterType = 'text' | 'select' | 'multiselect' | 'daterange' | 'autocomplete';

export interface CustomFilterOption {
    value: string;
    label: string;
}

export interface CustomFilter {
    key: string;
    label: string;
    type: CustomFilterType;
    placeholder?: string;
    options?: CustomFilterOption[];
    getOptions?: (items: any[]) => CustomFilterOption[];
    filterFunction: (item: any, value: any) => boolean;
}

export interface CustomFilterValue {
    [key: string]: any;
}

// Componentes de filtros personalizados
const TextFilter: React.FC<{
    filter: CustomFilter;
    value: string;
    onChange: (value: string) => void;
}> = ({ filter, value, onChange }) => (
    <div className="flex flex-col space-y-1">
        <label className="text-sm font-medium text-gray-700">{filter.label}</label>
        <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={filter.placeholder}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
    </div>
);

const SelectFilter: React.FC<{
    filter: CustomFilter;
    value: string;
    onChange: (value: string) => void;
}> = ({ filter, value, onChange }) => {
    const options = filter.options || [];
    
    return (
        <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-700">{filter.label}</label>
            <select
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="">{filter.placeholder || 'Selecione...'}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

const MultiSelectFilter: React.FC<{
    filter: CustomFilter;
    value: string[];
    onChange: (value: string[]) => void;
}> = ({ filter, value, onChange }) => {
    const options = filter.options || [];
    const selectedValues = value || [];
    
    const handleToggle = (optionValue: string) => {
        const newValues = selectedValues.includes(optionValue)
            ? selectedValues.filter(v => v !== optionValue)
            : [...selectedValues, optionValue];
        onChange(newValues);
    };
    
    return (
        <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-700">{filter.label}</label>
            <div className="border border-gray-300 rounded-md p-2 max-h-32 overflow-y-auto">
                {options.map((option) => (
                    <label key={option.value} className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                        <input
                            type="checkbox"
                            checked={selectedValues.includes(option.value)}
                            onChange={() => handleToggle(option.value)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm">{option.label}</span>
                    </label>
                ))}
            </div>
        </div>
    );
};

const DateRangeFilter: React.FC<{
    filter: CustomFilter;
    value: { start?: string; end?: string };
    onChange: (value: { start?: string; end?: string }) => void;
}> = ({ filter, value, onChange }) => {
    const dateValue = value || {};
    
    return (
        <div className="flex flex-col space-y-1">
            <label className="text-sm font-medium text-gray-700">{filter.label}</label>
            <div className="flex space-x-2">
                <input
                    type="date"
                    value={dateValue.start || ''}
                    onChange={(e) => onChange({ ...dateValue, start: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
                    placeholder="Data inicial"
                />
                <input
                    type="date"
                    value={dateValue.end || ''}
                    onChange={(e) => onChange({ ...dateValue, end: e.target.value })}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1"
                    placeholder="Data final"
                />
            </div>
        </div>
    );
};

const AutocompleteFilter: React.FC<{
    filter: CustomFilter;
    value: string;
    onChange: (value: string) => void;
    items: any[];
}> = ({ filter, value, onChange, items }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState(value || '');
    
    const options = useMemo(() => {
        if (filter.getOptions) {
            return filter.getOptions(items);
        }
        return filter.options || [];
    }, [filter, items]);
    
    const filteredOptions = useMemo(() => {
        if (!inputValue) return options;
        return options.filter(option => 
            option.label.toLowerCase().includes(inputValue.toLowerCase())
        );
    }, [options, inputValue]);
    
    const handleSelect = (option: CustomFilterOption) => {
        setInputValue(option.label);
        onChange(option.value);
        setIsOpen(false);
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputValue(newValue);
        setIsOpen(true);
        
        // Se o valor não corresponde a nenhuma opção, limpa o filtro
        const matchingOption = options.find(opt => opt.label === newValue);
        if (!matchingOption && newValue === '') {
            onChange('');
        }
    };
    
    return (
        <div className="flex flex-col space-y-1 relative">
            <label className="text-sm font-medium text-gray-700">{filter.label}</label>
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onFocus={() => setIsOpen(true)}
                onBlur={() => setTimeout(() => setIsOpen(false), 200)}
                placeholder={filter.placeholder}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {isOpen && filteredOptions.length > 0 && (
                <div className="absolute top-full left-0 right-0 z-10 bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                    {filteredOptions.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => handleSelect(option)}
                            className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                        >
                            {option.label}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const CustomFilterComponent: React.FC<{
    filter: CustomFilter;
    value: any;
    onChange: (value: any) => void;
    items: any[];
}> = ({ filter, value, onChange, items }) => {
    switch (filter.type) {
        case 'text':
            return <TextFilter filter={filter} value={value} onChange={onChange} />;
        case 'select':
            return <SelectFilter filter={filter} value={value} onChange={onChange} />;
        case 'multiselect':
            return <MultiSelectFilter filter={filter} value={value} onChange={onChange} />;
        case 'daterange':
            return <DateRangeFilter filter={filter} value={value} onChange={onChange} />;
        case 'autocomplete':
            return <AutocompleteFilter filter={filter} value={value} onChange={onChange} items={items} />;
        default:
            return null;
    }
};

export interface ItemSelectorDialogProps<T> {
    // Dados e estado
    items: T[];
    isLoading?: boolean;
    error?: string | Error | null;
    
    // Configuração de campos
    searchFields: SearchField[];
    sortFields: SortField[];
    getItemId: (item: T) => string;
    
    // Renderização customizada
    renderItem: (item: T, isSelected: boolean) => ReactNode;
    
    // Configuração do diálogo
    title: string;
    triggerButton: ReactNode;
    
    // Callbacks
    onSelect?: (selectedItems: T[]) => void;
    onValidate?: (items: T[]) => string | null; // Retorna mensagem de erro ou null se válido
    
    // Configurações opcionais
    maxHeight?: string;
    dialogWidth?: string;
    defaultSearchField?: string;
    defaultSortField?: string;
    defaultSortDirection?: 'asc' | 'desc';
    
    // Configurações de paginação
    enablePagination?: boolean;
    itemsPerPage?: number;
    defaultPage?: number;
    
    // Filtros personalizados
    customFilters?: CustomFilter[];
    defaultCustomFilters?: CustomFilterValue;
}

export default function ItemSelectorDialog<T>({
    items,
    isLoading = false,
    error = null,
    searchFields,
    sortFields,
    getItemId,
    renderItem,
    title,
    triggerButton,
    onSelect,
    onValidate,
    maxHeight = "max-h-96",
    dialogWidth = "max-w-6xl",
    defaultSearchField,
    defaultSortField,
    defaultSortDirection = 'asc',
    enablePagination = false,
    itemsPerPage = 10,
    defaultPage = 1,
    customFilters = [],
    defaultCustomFilters = {}
}: ItemSelectorDialogProps<T>) {
    const [showDialog, setShowDialog] = useState(false);
    const [selectedItems, setSelectedItems] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchField, setSearchField] = useState(defaultSearchField || searchFields[0]?.key || "");
    const [sortOrder, setSortOrder] = useState(defaultSortField || sortFields[0]?.key || "");
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>(defaultSortDirection);
    const [currentPage, setCurrentPage] = useState(defaultPage);
    const [customFilterValues, setCustomFilterValues] = useState<CustomFilterValue>(defaultCustomFilters);
    const [exactSearch, setExactSearch] = useState(false);
    const [validationError, setValidationError] = useState<string | null>(null);
    const isInitialMount = useRef(true);

    // Filtrar e ordenar dados
    const filteredAndSortedData = useMemo(() => {
        const filtered = items.filter(item => {
            // Filtro de busca padrão
            if (searchTerm) {
                const fieldValue = (item as any)[searchField];
                const fieldValueStr = fieldValue?.toString().toLowerCase() || '';
                const searchTermLower = searchTerm.toLowerCase();
                
                const matchesSearch = exactSearch 
                    ? fieldValueStr === searchTermLower
                    : fieldValueStr.includes(searchTermLower);
                    
                if (!matchesSearch) return false;
            }
            
            // Filtros personalizados
            for (const filter of customFilters) {
                const filterValue = customFilterValues[filter.key];
                if (filterValue !== undefined && filterValue !== null && filterValue !== '' && 
                    (Array.isArray(filterValue) ? filterValue.length > 0 : true)) {
                    if (!filter.filterFunction(item, filterValue)) {
                        return false;
                    }
                }
            }
            
            return true;
        });

        // Aplicar ordenação
        return filtered.sort((a, b) => {
            const aValue = (a as any)[sortOrder];
            const bValue = (b as any)[sortOrder];
            
            let result = 0;
            
            // Comparação baseada no tipo
            if (aValue instanceof Date && bValue instanceof Date) {
                result = aValue.getTime() - bValue.getTime();
            } else if (typeof aValue === 'number' && typeof bValue === 'number') {
                result = aValue - bValue;
            } else {
                result = (aValue?.toString() || '').localeCompare(bValue?.toString() || '');
            }
            
            return sortDirection === 'desc' ? -result : result;
        });
    }, [items, searchTerm, sortOrder, searchField, sortDirection, customFilters, customFilterValues, exactSearch]);

    // Cálculos de paginação
    const totalItems = filteredAndSortedData.length;
    const totalPages = enablePagination ? Math.ceil(totalItems / itemsPerPage) : 1;
    const startIndex = enablePagination ? (currentPage - 1) * itemsPerPage : 0;
    const endIndex = enablePagination ? startIndex + itemsPerPage : totalItems;
    
    // Dados da página atual
    const paginatedData = enablePagination 
        ? filteredAndSortedData.slice(startIndex, endIndex)
        : filteredAndSortedData;

    // Reset da página quando os filtros mudam
    const resetPage = () => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(1);
        }
    };
    
    // Efeito para resetar página quando necessário
    useMemo(() => {
        resetPage();
    }, [totalPages, currentPage]);
    
    // Reset da página quando filtros de busca mudarem
    useEffect(() => {
        if (enablePagination) {
            setCurrentPage(1);
        }
    }, [searchTerm, searchField, sortOrder, sortDirection, enablePagination, customFilterValues, exactSearch]);

    // Reset states when dialog opens (only on first open, not during interactions)
    useEffect(() => {
        if (showDialog && isInitialMount.current) {
            setSelectedItems([]);
            setSearchTerm("");
            setCurrentPage(1);
            setCustomFilterValues(defaultCustomFilters);
            setSearchField(defaultSearchField || searchFields[0]?.key || "");
            setSortOrder(defaultSortField || sortFields[0]?.key || "");
            setSortDirection(defaultSortDirection);
            setValidationError(null);
            isInitialMount.current = false;
        } else if (!showDialog) {
            // Reset flag when dialog closes
            isInitialMount.current = true;
        }
    }, [showDialog, defaultCustomFilters, defaultSearchField, searchFields, defaultSortField, sortFields, defaultSortDirection]);

    // Limpar erro de validação quando não há itens selecionados (mas não interferir na seleção)
    useEffect(() => {
        if (selectedItems.length === 0 && validationError) {
            setValidationError(null);
        }
    }, [selectedItems, validationError]);

    const handleSelectItem = (itemId: string, checked: boolean) => {
        setSelectedItems(prev => 
            checked 
                ? [...prev, itemId]
                : prev.filter(id => id !== itemId)
        );
    };

    const handleConfirmSelection = () => {
        const selectedItemsData = items.filter(item => selectedItems.includes(getItemId(item)));
        
        // Executar validação se fornecida
        if (onValidate) {
            const validationResult = onValidate(selectedItemsData);
            if (validationResult) {
                setValidationError(validationResult);
                return; // Não fechar o dialog se houver erro
            }
        }
        
        // Limpar erro de validação se passou na validação
        setValidationError(null);
        
        onSelect?.(selectedItemsData);
        setShowDialog(false);
        setSelectedItems([]);
    };

    const currentSearchField = searchFields.find(field => field.key === searchField);

    return (
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
            <DialogTrigger asChild>
                {triggerButton}
            </DialogTrigger>
            <DialogContent className={`${dialogWidth} max-h-[90vh] overflow-hidden flex flex-col`}>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                </DialogHeader>
                
                {/* Filtros de Busca */}
                <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                        <Search className="h-4 w-4 text-muted-foreground" />
                        <Select value={searchField} onValueChange={setSearchField}>
                            <SelectTrigger className="w-48">
                                <SelectValue placeholder="Campo de busca" />
                            </SelectTrigger>
                            <SelectContent>
                                {searchFields.map(field => (
                                    <SelectItem key={field.key} value={field.key}>
                                        {field.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className="relative flex-1">
                            <Input
                                placeholder={currentSearchField?.placeholder || `Buscar por ${currentSearchField?.label || 'campo selecionado'}...`}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pr-8"
                            />
                            {searchTerm && (
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100"
                                    title="Limpar busca"
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            )}
                        </div>
                        <div className="flex items-center space-x-2">
                            <Switch
                                id="exact-search"
                                checked={exactSearch}
                                onCheckedChange={setExactSearch}
                            />
                            <label 
                                htmlFor="exact-search" 
                                className="text-sm font-medium cursor-pointer whitespace-nowrap"
                                title="Quando ativado, busca pelo valor exato do campo"
                            >
                                Busca exata
                            </label>
                        </div>
                    </div>
                    <div className="flex flex-row justify-between items-center">
                        <span className="text-xs">Ordenar por:</span>
                        <div className="flex items-center space-x-2">
                            <Select value={sortOrder} onValueChange={setSortOrder}>
                                <SelectTrigger className="w-48">
                                    <SelectValue placeholder="Selecione a ordenação" />
                                </SelectTrigger>
                                <SelectContent>
                                    {sortFields.map(field => (
                                        <SelectItem key={field.key} value={field.key}>
                                            {field.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')}
                                className="px-2"
                                title={sortDirection === 'asc' ? 'Ordem crescente - clique para decrescente' : 'Ordem decrescente - clique para crescente'}
                            >
                                {sortDirection === 'asc' ? (
                                    <ArrowUp className="h-4 w-4" />
                                ) : (
                                    <ArrowDown className="h-4 w-4" />
                                )}
                            </Button>
                        </div>
                    </div>
                    </div>

                    {/* Filtros personalizados */}
                    {customFilters.length > 0 && (
                        <div className="border-t pt-4">
                            <h3 className="text-sm font-medium text-gray-700 mb-3">Filtros</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {customFilters.map((filter) => (
                                    <CustomFilterComponent
                                        key={filter.key}
                                        filter={filter}
                                        value={customFilterValues[filter.key]}
                                        onChange={(value) => {
                                            setCustomFilterValues(prev => ({
                                                ...prev,
                                                [filter.key]: value
                                            }));
                                        }}
                                        items={items}
                                    />
                                ))}
                            </div>
                            
                            {/* Botão para limpar filtros */}
                            <div className="mt-4 flex justify-end">
                                <button
                                    onClick={() => setCustomFilterValues({})}
                                    className="px-3 py-1 text-sm text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50"
                                >
                                    Limpar Filtros
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Lista de itens */}
                <div className={`grid gap-4 ${maxHeight} overflow-y-auto`}>
                    {isLoading ? (
                        <div className="flex items-center justify-center py-8">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                            <span className="ml-2 text-muted-foreground">Carregando...</span>
                        </div>
                    ) : error ? (
                        <div className="flex justify-center items-center h-32">
                            <div className="text-sm text-red-500">
                                {typeof error === 'string' ? error : 'Erro ao carregar dados'}
                            </div>
                        </div>
                    ) : paginatedData.length > 0 ? (
                        paginatedData.map((item) => {
                            const itemId = getItemId(item);
                            const isSelected = selectedItems.includes(itemId);
                            return (
                                <div
                                    key={itemId}
                                    className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-md ${
                                        isSelected ? 'border-primary bg-primary/5 shadow-sm' : 'border-border hover:border-primary/50'
                                    }`}
                                    onClick={() => handleSelectItem(itemId, !isSelected)}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start space-x-3 flex-1">
                                            <Checkbox
                                                checked={isSelected}
                                                onChange={() => handleSelectItem(itemId, !isSelected)}
                                                className="mt-1"
                                            />
                                            <div className="flex-1">
                                                {renderItem(item, isSelected)}
                                            </div>
                                        </div>
                                        
                                        {isSelected && (
                                            <CheckCircle className="h-5 w-5 text-primary ml-2 flex-shrink-0" />
                                        )}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="text-center py-8 text-muted-foreground">
                            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                            <p>Nenhum item encontrado</p>
                            <p className="text-sm">Tente ajustar os termos de busca</p>
                        </div>
                    )}
                </div>
                
                {/* Informações e controles de paginação */}
                <div className="flex items-center justify-between text-xs">
                    <span>Total de Itens encontrados: {totalItems}</span>
                    {enablePagination && totalPages > 1 && (
                        <div className="flex items-center space-x-2">
                            <span className="text-muted-foreground">
                                Página {currentPage} de {totalPages}
                            </span>
                            <div className="flex items-center space-x-1">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                    disabled={currentPage === 1}
                                    className="h-8 w-8 p-0"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                    disabled={currentPage === totalPages}
                                    className="h-8 w-8 p-0"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
                     {/* Alert de Validação */}
                {validationError && (
                    <Alert variant="destructive" className="mb-4 flex flex-row bg-red-50">
                        <Ban className="h-4 w-4" />
                        <AlertDescription>{validationError}</AlertDescription>
                    </Alert>
                )}
                {/* Footer com informações e botões */}
                {selectedItems.length > 0 && (
                    <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                        <span className="text-sm font-medium">
                            {selectedItems.length} item(ns) selecionado(s)
                        </span>
                        <div className="flex gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setSelectedItems([])}
                            >
                                Limpar Seleção
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                onClick={handleConfirmSelection}
                            >
                                Adicionar Selecionados
                            </Button>
                        </div>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}