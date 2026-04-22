# ListPage

Um componente React versátil e reutilizável para exibição de listas de dados com suporte a visualização em tabela e cards, busca, paginação, estatísticas e ações personalizáveis.

## Características

- ✅ **Dual View**: Alternância entre visualização em tabela e cards
- ✅ **Busca Integrada**: Sistema de busca com placeholder customizável
- ✅ **Paginação**: Controle de tamanho de página e navegação
- ✅ **Estatísticas**: Cards de estatísticas configuráveis
- ✅ **Ações Personalizáveis**: Header actions e row actions
- ✅ **TypeScript**: Totalmente tipado com generics
- ✅ **Responsivo**: Layout adaptável para diferentes tamanhos de tela
- ✅ **Estados Vazios**: Mensagens e ações para estados sem dados

## Instalação

O componente utiliza as seguintes dependências externas:

```bash
npm install react lucide-react
```

Para TypeScript (se não estiver instalado):

```bash
npm install -D typescript @types/react @types/react-dom
```

## Dependências

O componente utiliza os seguintes componentes internos:

- `PageHeader`: Cabeçalho da página com título, descrição e ações
- `StatCard`: Cards de estatísticas
- `DataTable`: Tabela de dados com funcionalidades avançadas
- `CardView`: Visualização em cards

**Nota**: Certifique-se de que todos os componentes internos estão implementados e disponíveis no seu projeto antes de usar o `ListPage`.

## Interfaces e Tipos

### StatCardData

```tsx
interface StatCardData {
  title: string;              // Título do card
  value: string | number;     // Valor principal
  description?: string;       // Descrição opcional
  icon: ReactNode;           // Ícone do card
  valueClassName?: string;    // Classes CSS para o valor
}
```

### ListPageProps

| Categoria | Prop | Tipo | Padrão | Descrição |
|-----------|------|------|--------|-----------|
| **Configuração da Página** |||||
| `title` | `string` | - | **Obrigatório**: Título da página |
| `description` | `string` | - | **Obrigatório**: Descrição da página |
| `icon` | `ReactNode` | - | **Obrigatório**: Ícone da página |
| **Dados** |||||
| `data` | `T[]` | - | **Obrigatório**: Array de dados originais |
| `filteredData` | `T[]` | - | **Obrigatório**: Array de dados filtrados |
| `statsCards` | `StatCardData[]` | - | **Obrigatório**: Cards de estatísticas |
| **Configuração da Tabela** |||||
| `columns` | `ColumnDef<T>[]` | - | **Obrigatório**: Definições das colunas |
| `convertToCardItems` | `(data: T[]) => CardItem[]` | - | **Obrigatório**: Função para converter dados em cards |
| **Busca e Filtros** |||||
| `searchTerm` | `string` | - | **Obrigatório**: Termo de busca atual |
| `onSearchChange` | `(value: string) => void` | - | **Obrigatório**: Callback para mudança de busca |
| `searchPlaceholder` | `string` | `"Buscar..."` | Placeholder do campo de busca |
| **Modo de Visualização** |||||
| `viewMode` | `"table" \| "cards"` | - | **Obrigatório**: Modo de visualização atual |
| `onViewModeChange` | `(mode) => void` | - | **Obrigatório**: Callback para mudança de modo |
| **Ações** |||||
| `headerActions` | `ReactNode` | - | Ações do cabeçalho |
| **Específico da Tabela** |||||
| `onRowClick` | `(item: T) => void` | - | Callback para clique na linha |
| `tableTitle` | `string` | - | Título da tabela |
| `pageSize` | `number` | `10` | Tamanho da página |
| `onPageSizeChange` | `(pageSize: number) => void` | - | Callback para mudança de tamanho |
| **Específico dos Cards** |||||
| `cardsTitle` | `string` | - | Título dos cards |
| `emptyStateTitle` | `string` | `"Nenhum item encontrado"` | Título do estado vazio |
| `emptyStateDescription` | `string` | `"Não há itens que correspondam aos critérios de busca."` | Descrição do estado vazio |
| `emptyStateIcon` | `ReactNode` | - | Ícone do estado vazio |
| `emptyStateAction` | `ReactNode` | - | Ação do estado vazio |
| `cardsPerRow` | `number` | `1` | Número de cards por linha |
| **Configurações Opcionais** |||||
| `showFilters` | `boolean` | - | Mostrar filtros |
| `onToggleFilters` | `() => void` | - | Callback para toggle de filtros |
| `className` | `string` | - | Classes CSS adicionais |
| `useGridLayout` | `boolean` | `false` | Usar layout em grid |
| `firstFullWidth` | `boolean` | `false` | Primeiro card em largura total |

## Propriedades Obrigatórias

### Sempre Obrigatórias
- `title`: Título da página
- `description`: Descrição da página
- `icon`: Ícone da página
- `data`: Array de dados originais
- `filteredData`: Array de dados filtrados
- `statsCards`: Cards de estatísticas
- `columns`: Definições das colunas da tabela
- `convertToCardItems`: Função para converter dados em cards
- `searchTerm`: Termo de busca atual
- `onSearchChange`: Callback para mudança de busca
- `viewMode`: Modo de visualização atual
- `onViewModeChange`: Callback para mudança de modo

## Exemplos de Uso

### 1. Exemplo Básico - Lista de Produtos

```tsx
import { useState } from 'react';
import { Package, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import ListPage, { StatCardData } from '@/components/common/ListPage';
import { ColumnDef } from '@/components/common/DataTable';
import { CardItem } from '@/components/common/CardView';

interface Produto {
  id: string;
  nome: string;
  categoria: string;
  preco: number;
  estoque: number;
  status: 'ativo' | 'inativo';
}

const produtos: Produto[] = [
  {
    id: '1',
    nome: 'Notebook Dell',
    categoria: 'Eletrônicos',
    preco: 2500.00,
    estoque: 15,
    status: 'ativo'
  },
  {
    id: '2',
    nome: 'Mouse Logitech',
    categoria: 'Periféricos',
    preco: 89.90,
    estoque: 0,
    status: 'inativo'
  },
];

function ProdutosPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [pageSize, setPageSize] = useState(10);

  // Filtrar dados baseado na busca
  const filteredData = produtos.filter(produto =>
    produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produto.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Estatísticas
  const statsCards: StatCardData[] = [
    {
      title: 'Total de Produtos',
      value: produtos.length,
      description: 'Produtos cadastrados',
      icon: <Package className="h-4 w-4" />,
    },
    {
      title: 'Produtos Ativos',
      value: produtos.filter(p => p.status === 'ativo').length,
      description: 'Em estoque',
      icon: <CheckCircle className="h-4 w-4" />,
      valueClassName: 'text-green-600',
    },
    {
      title: 'Sem Estoque',
      value: produtos.filter(p => p.estoque === 0).length,
      description: 'Produtos zerados',
      icon: <AlertCircle className="h-4 w-4" />,
      valueClassName: 'text-red-600',
    },
    {
      title: 'Valor Total',
      value: `R$ ${produtos.reduce((acc, p) => acc + (p.preco * p.estoque), 0).toFixed(2)}`,
      description: 'Em estoque',
      icon: <TrendingUp className="h-4 w-4" />,
      valueClassName: 'text-blue-600',
    },
  ];

  // Definições das colunas
  const columns: ColumnDef<Produto>[] = [
    {
      accessorKey: 'nome',
      header: 'Nome',
    },
    {
      accessorKey: 'categoria',
      header: 'Categoria',
    },
    {
      accessorKey: 'preco',
      header: 'Preço',
      cell: ({ row }) => `R$ ${row.original.preco.toFixed(2)}`,
    },
    {
      accessorKey: 'estoque',
      header: 'Estoque',
      cell: ({ row }) => (
        <span className={row.original.estoque === 0 ? 'text-red-600' : 'text-green-600'}>
          {row.original.estoque}
        </span>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          row.original.status === 'ativo' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {row.original.status}
        </span>
      ),
    },
  ];

  // Converter para cards
  const convertToCardItems = (data: Produto[]): CardItem[] => {
    return data.map(produto => ({
      id: produto.id,
      title: produto.nome,
      subtitle: produto.categoria,
      content: [
        { label: 'Preço', value: `R$ ${produto.preco.toFixed(2)}` },
        { label: 'Estoque', value: produto.estoque.toString() },
        { label: 'Status', value: produto.status },
      ],
      actions: [
        {
          label: 'Editar',
          onClick: () => console.log('Editar', produto.id),
          variant: 'outline',
        },
        {
          label: 'Excluir',
          onClick: () => console.log('Excluir', produto.id),
          variant: 'destructive',
        },
      ],
    }));
  };

  const handleRowClick = (produto: Produto) => {
    console.log('Produto clicado:', produto);
  };

  return (
    <ListPage
      title="Produtos"
      description="Gerencie o catálogo de produtos da empresa"
      icon={<Package className="h-5 w-5" />}
      data={produtos}
      filteredData={filteredData}
      statsCards={statsCards}
      columns={columns}
      convertToCardItems={convertToCardItems}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      searchPlaceholder="Buscar produtos..."
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      onRowClick={handleRowClick}
      pageSize={pageSize}
      onPageSizeChange={setPageSize}
      cardsPerRow={3}
      headerActions={
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Novo Produto
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">
            Importar
          </button>
        </div>
      }
    />
  );
}

export default ProdutosPage;
```

### 2. Exemplo com Estado Vazio Customizado

```tsx
import { FileX, Plus } from 'lucide-react';

function ProdutosVaziosPage() {
  // ... outros estados e lógica

  return (
    <ListPage
      // ... outras props
      emptyStateTitle="Nenhum produto encontrado"
      emptyStateDescription="Comece adicionando seu primeiro produto ao catálogo."
      emptyStateIcon={<FileX className="h-12 w-12 text-gray-400" />}
      emptyStateAction={
        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Adicionar Produto
        </button>
      }
    />
  );
}
```

### 3. Exemplo com Layout em Grid

```tsx
function ProdutosGridPage() {
  // ... estados e lógica

  return (
    <ListPage
      // ... outras props
      useGridLayout={true}
      firstFullWidth={true}
      cardsPerRow={4}
      viewMode="cards"
      // ... outras props
    />
  );
}
```

### 4. Exemplo Completo com Filtros e Modal

```tsx
import { useState } from 'react';
import { Package, Filter, X } from 'lucide-react';
import ListPage, { StatCardData } from '@/components/common/ListPage';
import { ColumnDef } from '@/components/common/DataTable';
import { CardItem } from '@/components/common/CardView';

interface Produto {
  id: string;
  nome: string;
  categoria: string;
  preco: number;
  estoque: number;
  status: 'ativo' | 'inativo';
  fornecedor: string;
}

interface FiltrosProduto {
  categoria: string;
  status: string;
  precoMin: number;
  precoMax: number;
  fornecedor: string;
}

function ProdutosComFiltrosPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [pageSize, setPageSize] = useState(10);
  const [showFiltersModal, setShowFiltersModal] = useState(false);
  
  // Estados dos filtros
  const [filtros, setFiltros] = useState<FiltrosProduto>({
    categoria: '',
    status: '',
    precoMin: 0,
    precoMax: 0,
    fornecedor: '',
  });

  const produtos: Produto[] = [
    {
      id: '1',
      nome: 'Notebook Dell',
      categoria: 'Eletrônicos',
      preco: 2500.00,
      estoque: 15,
      status: 'ativo',
      fornecedor: 'Dell Inc.'
    },
    {
      id: '2',
      nome: 'Mouse Logitech',
      categoria: 'Periféricos',
      preco: 89.90,
      estoque: 0,
      status: 'inativo',
      fornecedor: 'Logitech'
    },
    // ... mais produtos
  ];

  // Aplicar filtros
  const aplicarFiltros = (produtos: Produto[]) => {
    return produtos.filter(produto => {
      const matchCategoria = !filtros.categoria || produto.categoria === filtros.categoria;
      const matchStatus = !filtros.status || produto.status === filtros.status;
      const matchPrecoMin = filtros.precoMin === 0 || produto.preco >= filtros.precoMin;
      const matchPrecoMax = filtros.precoMax === 0 || produto.preco <= filtros.precoMax;
      const matchFornecedor = !filtros.fornecedor || produto.fornecedor.toLowerCase().includes(filtros.fornecedor.toLowerCase());
      
      return matchCategoria && matchStatus && matchPrecoMin && matchPrecoMax && matchFornecedor;
    });
  };

  // Filtrar dados baseado na busca e filtros
  const filteredData = aplicarFiltros(
    produtos.filter(produto =>
      produto.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      produto.categoria.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Verificar se há filtros ativos
  const hasActiveFilters = Object.values(filtros).some(value => 
    value !== '' && value !== 0
  );

  // Limpar filtros
  const limparFiltros = () => {
    setFiltros({
      categoria: '',
      status: '',
      precoMin: 0,
      precoMax: 0,
      fornecedor: '',
    });
  };

  // Estatísticas (considerando filtros)
  const statsCards: StatCardData[] = [
    {
      title: 'Total Filtrado',
      value: filteredData.length,
      description: `de ${produtos.length} produtos`,
      icon: <Package className="h-4 w-4" />,
    },
    {
      title: 'Produtos Ativos',
      value: filteredData.filter(p => p.status === 'ativo').length,
      description: 'Em estoque',
      icon: <Package className="h-4 w-4" />,
      valueClassName: 'text-green-600',
    },
    {
      title: 'Sem Estoque',
      value: filteredData.filter(p => p.estoque === 0).length,
      description: 'Produtos zerados',
      icon: <Package className="h-4 w-4" />,
      valueClassName: 'text-red-600',
    },
    {
      title: 'Valor Médio',
      value: filteredData.length > 0 
        ? `R$ ${(filteredData.reduce((acc, p) => acc + p.preco, 0) / filteredData.length).toFixed(2)}`
        : 'R$ 0,00',
      description: 'Preço médio',
      icon: <Package className="h-4 w-4" />,
      valueClassName: 'text-blue-600',
    },
  ];

  // Definições das colunas
  const columns: ColumnDef<Produto>[] = [
    {
      accessorKey: 'nome',
      header: 'Nome',
    },
    {
      accessorKey: 'categoria',
      header: 'Categoria',
    },
    {
      accessorKey: 'fornecedor',
      header: 'Fornecedor',
    },
    {
      accessorKey: 'preco',
      header: 'Preço',
      cell: ({ row }) => `R$ ${row.original.preco.toFixed(2)}`,
    },
    {
      accessorKey: 'estoque',
      header: 'Estoque',
      cell: ({ row }) => (
        <span className={row.original.estoque === 0 ? 'text-red-600' : 'text-green-600'}>
          {row.original.estoque}
        </span>
      ),
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          row.original.status === 'ativo' 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {row.original.status}
        </span>
      ),
    },
  ];

  // Converter para cards
  const convertToCardItems = (data: Produto[]): CardItem[] => {
    return data.map(produto => ({
      id: produto.id,
      title: produto.nome,
      subtitle: `${produto.categoria} - ${produto.fornecedor}`,
      content: [
        { label: 'Preço', value: `R$ ${produto.preco.toFixed(2)}` },
        { label: 'Estoque', value: produto.estoque.toString() },
        { label: 'Status', value: produto.status },
      ],
      actions: [
        {
          label: 'Editar',
          onClick: () => console.log('Editar', produto.id),
          variant: 'outline',
        },
      ],
    }));
  };

  // Modal de Filtros
  const FiltersModal = () => {
    if (!showFiltersModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filtros
            </h3>
            <button
              onClick={() => setShowFiltersModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Categoria */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Categoria
              </label>
              <select
                value={filtros.categoria}
                onChange={(e) => setFiltros(prev => ({ ...prev, categoria: e.target.value }))}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Todas as categorias</option>
                <option value="Eletrônicos">Eletrônicos</option>
                <option value="Periféricos">Periféricos</option>
                <option value="Móveis">Móveis</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                value={filtros.status}
                onChange={(e) => setFiltros(prev => ({ ...prev, status: e.target.value }))}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="">Todos os status</option>
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
              </select>
            </div>

            {/* Faixa de Preço */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preço Mín.
                </label>
                <input
                  type="number"
                  value={filtros.precoMin || ''}
                  onChange={(e) => setFiltros(prev => ({ ...prev, precoMin: Number(e.target.value) }))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preço Máx.
                </label>
                <input
                  type="number"
                  value={filtros.precoMax || ''}
                  onChange={(e) => setFiltros(prev => ({ ...prev, precoMax: Number(e.target.value) }))}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="0"
                />
              </div>
            </div>

            {/* Fornecedor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fornecedor
              </label>
              <input
                type="text"
                value={filtros.fornecedor}
                onChange={(e) => setFiltros(prev => ({ ...prev, fornecedor: e.target.value }))}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Digite o nome do fornecedor"
              />
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button
              onClick={limparFiltros}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Limpar
            </button>
            <button
              onClick={() => setShowFiltersModal(false)}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Aplicar
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <ListPage
        title="Produtos"
        description="Gerencie o catálogo de produtos da empresa"
        icon={<Package className="h-5 w-5" />}
        data={produtos}
        filteredData={filteredData}
        statsCards={statsCards}
        columns={columns}
        convertToCardItems={convertToCardItems}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        searchPlaceholder="Buscar produtos..."
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        cardsPerRow={3}
        showFilters={hasActiveFilters}
        onToggleFilters={() => setShowFiltersModal(true)}
        headerActions={
          <div className="flex gap-2">
            <button 
              onClick={() => setShowFiltersModal(true)}
              className={`px-4 py-2 border rounded-md flex items-center gap-2 ${
                hasActiveFilters 
                  ? 'border-blue-500 text-blue-600 bg-blue-50' 
                  : 'border-gray-300 hover:bg-gray-50'
              }`}
            >
              <Filter className="h-4 w-4" />
              Filtros
              {hasActiveFilters && (
                <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-0.5">
                  {Object.values(filtros).filter(v => v !== '' && v !== 0).length}
                </span>
              )}
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Novo Produto
            </button>
          </div>
        }
      />
      
      {/* Modal de Filtros */}
      <FiltersModal />
    </>
  );
}

export default ProdutosComFiltrosPage;
```

## Funcionalidades Avançadas

### Controle de Filtros

```tsx
const [showFilters, setShowFilters] = useState(false);

<ListPage
  // ... outras props
  showFilters={showFilters}
  onToggleFilters={() => setShowFilters(!showFilters)}
/>
```

### Ações Personalizadas no Header

```tsx
const headerActions = (
  <div className="flex gap-2">
    <button onClick={handleExport}>
      Exportar
    </button>
    <button onClick={handleImport}>
      Importar
    </button>
    <button onClick={handleAdd}>
      Adicionar
    </button>
  </div>
);

<ListPage
  // ... outras props
  headerActions={headerActions}
/>
```

### Callback de Clique na Linha

```tsx
const handleRowClick = (item: Produto) => {
  // Navegar para página de detalhes
  router.push(`/produtos/${item.id}`);
};

<ListPage
  // ... outras props
  onRowClick={handleRowClick}
/>
```

## Dicas de Uso

1. **Performance**: Para listas grandes, implemente paginação server-side

2. **Responsividade**: Use `cardsPerRow` adequadamente para diferentes tamanhos de tela

3. **Estados**: Sempre forneça mensagens claras para estados vazios

4. **Busca**: Implemente debounce na busca para melhor performance

5. **TypeScript**: Use generics para tipagem forte:
   ```tsx
   <ListPage<MinhaInterface>
     // ... props
   />
   ```

## Troubleshooting

### Problema: Cards não aparecem corretamente
- Verifique se `convertToCardItems` está retornando o formato correto
- Confirme que `CardItem` possui todas as propriedades necessárias

### Problema: Busca não funciona
- Certifique-se de que `filteredData` está sendo atualizado corretamente
- Verifique se `onSearchChange` está atualizando o estado

### Problema: Paginação não funciona
- Confirme que `onPageSizeChange` está implementado
- Verifique se o componente pai está gerenciando o estado da paginação

### Problema: Estatísticas não atualizam
- Certifique-se de que `statsCards` está sendo recalculado quando os dados mudam
- Use `useMemo` para otimizar o cálculo das estatísticas

## Estrutura de Arquivos Relacionados

```
components/common/
├── ListPage.tsx          # Componente principal
├── ListPage.md           # Esta documentação
├── PageHeader.tsx        # Cabeçalho da página
├── StatCard.tsx          # Cards de estatísticas
├── DataTable.tsx         # Componente de tabela
└── CardView.tsx          # Visualização em cards
```

## Contribuição

Para contribuir com melhorias:

1. Mantenha a compatibilidade com ambos os modos de visualização
2. Adicione testes para novas funcionalidades
3. Atualize a documentação com exemplos
4. Siga os padrões de TypeScript existentes
5. Considere a performance para listas grandes