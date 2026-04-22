# SearchBar

Componente de barra de busca condicional com suporte a filtros adicionais, encapsulado em um Card do shadcn/ui.

## Características

- ✅ Renderização condicional baseada em `showFilters`
- ✅ Input de busca com ícone integrado
- ✅ Suporte a filtros adicionais personalizados
- ✅ Layout responsivo em Card
- ✅ Placeholder customizável
- ✅ Classes CSS personalizáveis
- ✅ Integração com shadcn/ui
- ✅ TypeScript tipado

## Dependências

```bash
npm install lucide-react
npm install @/components/ui/card @/components/ui/input @/components/ui/button
```

## Interface

```typescript
interface SearchBarProps {
  searchTerm: string;                    // Valor atual da busca
  onSearchChange: (value: string) => void; // Callback para mudanças na busca
  placeholder?: string;                  // Placeholder do input
  showFilters?: boolean;                 // Controla se o componente é renderizado
  additionalFilters?: ReactNode;         // Filtros adicionais personalizados
  className?: string;                    // Classes CSS adicionais
}
```

## Uso Básico

```tsx
import { useState } from 'react';
import { SearchBar } from '@/components/common/SearchBar';

function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);

  return (
    <div className="space-y-6">
      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showFilters={showFilters}
        placeholder="Buscar produtos..."
      />
      
      {/* Lista de produtos filtrados */}
      <ProductsList searchTerm={searchTerm} />
    </div>
  );
}
```

## Exemplos de Uso

### Com Filtros Adicionais

```tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, Tag, DollarSign } from 'lucide-react';

function AdvancedSearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [dateRange, setDateRange] = useState('');

  const additionalFilters = (
    <>
      {/* Filtro de categoria */}
      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger className="w-40">
          <Tag className="h-4 w-4 mr-2" />
          <SelectValue placeholder="Categoria" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="electronics">Eletrônicos</SelectItem>
          <SelectItem value="clothing">Roupas</SelectItem>
          <SelectItem value="books">Livros</SelectItem>
          <SelectItem value="home">Casa</SelectItem>
        </SelectContent>
      </Select>
      
      {/* Filtro de preço */}
      <Select value={priceRange} onValueChange={setPriceRange}>
        <SelectTrigger className="w-40">
          <DollarSign className="h-4 w-4 mr-2" />
          <SelectValue placeholder="Preço" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0-50">R$ 0 - 50</SelectItem>
          <SelectItem value="50-100">R$ 50 - 100</SelectItem>
          <SelectItem value="100-500">R$ 100 - 500</SelectItem>
          <SelectItem value="500+">R$ 500+</SelectItem>
        </SelectContent>
      </Select>
      
      {/* Filtro de data */}
      <Button variant="outline" size="sm">
        <Calendar className="h-4 w-4 mr-2" />
        Data
      </Button>
      
      {/* Botão de limpar filtros */}
      <Button 
        variant="ghost" 
        size="sm"
        onClick={() => {
          setSearchTerm('');
          setCategory('');
          setPriceRange('');
          setDateRange('');
        }}
      >
        Limpar
      </Button>
    </>
  );

  return (
    <SearchBar 
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      showFilters={true}
      placeholder="Buscar produtos, marcas, categorias..."
      additionalFilters={additionalFilters}
    />
  );
}
```

### Com Toggle de Filtros

```tsx
function ToggleableSearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');

  const additionalFilters = showFilters ? (
    <>
      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="active">Ativo</SelectItem>
          <SelectItem value="inactive">Inativo</SelectItem>
          <SelectItem value="pending">Pendente</SelectItem>
        </SelectContent>
      </Select>
      
      <Select value={priority} onValueChange={setPriority}>
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Prioridade" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high">Alta</SelectItem>
          <SelectItem value="medium">Média</SelectItem>
          <SelectItem value="low">Baixa</SelectItem>
        </SelectContent>
      </Select>
    </>
  ) : undefined;

  return (
    <div className="space-y-4">
      {/* Controle de visibilidade */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Tarefas</h2>
        <Button 
          variant="outline" 
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-4 w-4 mr-2" />
          {showFilters ? 'Ocultar' : 'Mostrar'} Filtros
        </Button>
      </div>
      
      {/* SearchBar condicional */}
      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showFilters={showFilters}
        placeholder="Buscar tarefas..."
        additionalFilters={additionalFilters}
      />
    </div>
  );
}
```

### Em DataTable

```tsx
function DataTableWithSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(true);
  const [sortBy, setSortBy] = useState('');
  const [filterBy, setFilterBy] = useState('');

  const additionalFilters = (
    <>
      <Select value={sortBy} onValueChange={setSortBy}>
        <SelectTrigger className="w-40">
          <ArrowUpDown className="h-4 w-4 mr-2" />
          <SelectValue placeholder="Ordenar por" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="name">Nome</SelectItem>
          <SelectItem value="date">Data</SelectItem>
          <SelectItem value="status">Status</SelectItem>
        </SelectContent>
      </Select>
      
      <Select value={filterBy} onValueChange={setFilterBy}>
        <SelectTrigger className="w-40">
          <Filter className="h-4 w-4 mr-2" />
          <SelectValue placeholder="Filtrar por" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="active">Ativos</SelectItem>
          <SelectItem value="inactive">Inativos</SelectItem>
          <SelectItem value="all">Todos</SelectItem>
        </SelectContent>
      </Select>
    </>
  );

  return (
    <div className="space-y-6">
      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showFilters={showSearch}
        placeholder="Buscar registros..."
        additionalFilters={additionalFilters}
        className="mb-4"
      />
      
      <DataTable 
        data={filteredData}
        columns={columns}
        searchTerm={searchTerm}
        sortBy={sortBy}
        filterBy={filterBy}
      />
    </div>
  );
}
```

### Com Debounce

```tsx
import { useState, useEffect, useMemo } from 'react';
import { useDebounce } from '@/hooks/useDebounce';

function DebouncedSearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Debounce do termo de busca
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Efeito para busca com debounce
  useEffect(() => {
    if (debouncedSearchTerm) {
      setIsLoading(true);
      searchAPI(debouncedSearchTerm)
        .then(setResults)
        .finally(() => setIsLoading(false));
    } else {
      setResults([]);
    }
  }, [debouncedSearchTerm]);

  const additionalFilters = (
    <>
      {isLoading && (
        <div className="flex items-center text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          Buscando...
        </div>
      )}
      
      {results.length > 0 && (
        <div className="text-sm text-muted-foreground">
          {results.length} resultado(s) encontrado(s)
        </div>
      )}
    </>
  );

  return (
    <div className="space-y-4">
      <SearchBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        showFilters={true}
        placeholder="Digite para buscar..."
        additionalFilters={additionalFilters}
      />
      
      <SearchResults results={results} isLoading={isLoading} />
    </div>
  );
}
```

### Com Filtros Avançados

```tsx
import { DatePickerWithRange } from '@/components/ui/date-picker';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

function AdvancedFiltersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateRange, setDateRange] = useState();
  const [includeArchived, setIncludeArchived] = useState(false);
  const [tags, setTags] = useState([]);

  const additionalFilters = (
    <>
      {/* Separador visual */}
      <Separator orientation="vertical" className="h-8" />
      
      {/* Seletor de data */}
      <DatePickerWithRange 
        date={dateRange}
        onDateChange={setDateRange}
        placeholder="Selecionar período"
      />
      
      {/* Checkbox para arquivados */}
      <div className="flex items-center space-x-2">
        <Checkbox 
          id="archived"
          checked={includeArchived}
          onCheckedChange={setIncludeArchived}
        />
        <Label htmlFor="archived" className="text-sm">
          Incluir arquivados
        </Label>
      </div>
      
      {/* Tags */}
      <TagSelector 
        selectedTags={tags}
        onTagsChange={setTags}
        placeholder="Tags"
      />
      
      {/* Botão de reset */}
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => {
          setSearchTerm('');
          setDateRange(undefined);
          setIncludeArchived(false);
          setTags([]);
        }}
      >
        <X className="h-4 w-4 mr-2" />
        Limpar
      </Button>
    </>
  );

  return (
    <SearchBar 
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      showFilters={true}
      placeholder="Buscar em todos os campos..."
      additionalFilters={additionalFilters}
      className="mb-6"
    />
  );
}
```

### Responsivo

```tsx
function ResponsiveSearchBar() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const additionalFilters = (
    <div className={`flex ${isMobile ? 'flex-col space-y-2' : 'flex-row space-x-2'} items-start`}>
      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger className={isMobile ? 'w-full' : 'w-40'}>
          <SelectValue placeholder="Categoria" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas</SelectItem>
          <SelectItem value="tech">Tecnologia</SelectItem>
          <SelectItem value="business">Negócios</SelectItem>
        </SelectContent>
      </Select>
      
      {!isMobile && (
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Mais Filtros
        </Button>
      )}
    </div>
  );

  return (
    <SearchBar 
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      showFilters={true}
      placeholder={isMobile ? "Buscar..." : "Digite sua busca aqui..."}
      additionalFilters={additionalFilters}
    />
  );
}
```

### Com Estado de Loading

```tsx
function SearchWithLoading() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [resultCount, setResultCount] = useState(0);

  const additionalFilters = (
    <>
      {isSearching ? (
        <div className="flex items-center text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          Buscando...
        </div>
      ) : (
        searchTerm && (
          <div className="text-sm text-muted-foreground">
            {resultCount} resultado(s)
          </div>
        )
      )}
      
      <Button 
        variant="outline" 
        size="sm"
        disabled={isSearching}
      >
        <Settings className="h-4 w-4 mr-2" />
        Configurar
      </Button>
    </>
  );

  return (
    <SearchBar 
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      showFilters={true}
      placeholder="Buscar..."
      additionalFilters={additionalFilters}
    />
  );
}
```

## Props

| Prop | Tipo | Padrão | Obrigatório | Descrição |
|------|------|--------|-------------|----------|
| `searchTerm` | `string` | - | ✅ | Valor atual da busca |
| `onSearchChange` | `(value: string) => void` | - | ✅ | Callback para mudanças na busca |
| `placeholder` | `string` | `"Buscar..."` | ❌ | Placeholder do input |
| `showFilters` | `boolean` | `false` | ❌ | Controla se o componente é renderizado |
| `additionalFilters` | `ReactNode` | `undefined` | ❌ | Filtros adicionais personalizados |
| `className` | `string` | `undefined` | ❌ | Classes CSS adicionais para o Card |

## Comportamento

### Renderização Condicional
- O componente só é renderizado quando `showFilters` é `true`
- Retorna `null` quando `showFilters` é `false`
- Útil para controle dinâmico de visibilidade

### Layout
- Encapsulado em `Card` com `CardContent`
- Layout flexível com gap entre elementos
- Input de busca ocupa espaço flexível (`flex-1`)
- Filtros adicionais posicionados à direita

### Input de Busca
- Ícone de busca (`Search`) posicionado à esquerda
- Padding left ajustado para acomodar o ícone
- Valor controlado via props
- Callback executado a cada mudança

## Casos de Uso Comuns

- ✅ Barras de busca em listas e tabelas
- ✅ Filtros avançados em dashboards
- ✅ Sistemas de busca com múltiplos critérios
- ✅ Interfaces de e-commerce
- ✅ Catálogos e inventários
- ✅ Sistemas de gerenciamento
- ✅ Páginas de relatórios
- ✅ Ferramentas de administração

## Notas

- **Renderização condicional**: Componente só renderiza quando `showFilters` é `true`
- **Flexibilidade**: `additionalFilters` aceita qualquer ReactNode
- **Responsividade**: Layout flexível se adapta ao conteúdo
- **Acessibilidade**: Input com label implícito via placeholder
- **Performance**: Componente leve, ideal para re-renderizações frequentes
- **Integração**: Funciona perfeitamente com DataTable e outros componentes
- **Customização**: Classes CSS personalizáveis via `className`
- **TypeScript**: Totalmente tipado para melhor DX