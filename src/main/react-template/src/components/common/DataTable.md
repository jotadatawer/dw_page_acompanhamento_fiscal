# DataTable

Componente de tabela de dados avançado baseado em TanStack Table com funcionalidades completas de ordenação, filtragem, paginação e busca global.

## Características

- ✅ Ordenação por colunas
- ✅ Filtragem e busca global
- ✅ Paginação completa
- ✅ Células customizáveis
- ✅ Estados de loading e vazio
- ✅ Clique em linhas
- ✅ Responsivo
- ✅ TypeScript genérico
- ✅ Integração com shadcn/ui

## Dependências

```bash
npm install @tanstack/react-table lucide-react
npm install @/components/ui/table
npm install @/components/ui/card
npm install @/components/ui/button
npm install @/components/ui/input
npm install @/lib/utils
```

## Interfaces

```typescript
interface ColumnDef<T> {
  key: keyof T | string;     // Chave da propriedade do objeto
  header: string;           // Texto do cabeçalho
  cell?: (item: T) => ReactNode; // Renderização customizada da célula
  className?: string;       // Classes CSS da coluna
  sortable?: boolean;       // Se a coluna é ordenável
  filterable?: boolean;     // Se a coluna é filtrável
  width?: string;          // Largura da coluna
}

interface DataTableProps<T> {
  data: T[];                    // Array de dados
  columns: ColumnDef<T>[];      // Definições das colunas
  className?: string;           // Classes CSS adicionais
  emptyMessage?: string;        // Mensagem quando vazio
  loading?: boolean;            // Estado de carregamento
  onRowClick?: (item: T) => void; // Callback de clique na linha
  searchable?: boolean;         // Habilitar busca global
  searchPlaceholder?: string;   // Placeholder da busca
  paginated?: boolean;          // Habilitar paginação
  pageSize?: number;           // Tamanho da página
  onPageSizeChange?: (pageSize: number) => void; // Callback mudança de tamanho
  title?: string;              // Título da tabela
  showHeader?: boolean;        // Mostrar cabeçalho do card
}
```

## Uso Básico

```tsx
import { DataTable } from '@/components/common/DataTable';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

function UsersTable() {
  const users: User[] = [
    { id: 1, name: 'João Silva', email: 'joao@email.com', role: 'Admin' },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', role: 'User' },
  ];

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nome' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Função' },
  ];

  return (
    <DataTable 
      data={users}
      columns={columns}
      title="Usuários"
    />
  );
}
```

## Exemplos Avançados

### Tabela com Células Customizadas

```tsx
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit, Trash2 } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  status: 'active' | 'inactive';
  category: string;
}

function ProductsTable() {
  const products: Product[] = [
    { id: 1, name: 'Notebook', price: 2500, status: 'active', category: 'Electronics' },
    { id: 2, name: 'Mouse', price: 50, status: 'inactive', category: 'Accessories' },
  ];

  const handleEdit = (product: Product) => {
    console.log('Editar:', product);
  };

  const handleDelete = (product: Product) => {
    console.log('Excluir:', product);
  };

  const columns = [
    { key: 'id', header: 'ID', width: '80px' },
    { key: 'name', header: 'Produto' },
    {
      key: 'price',
      header: 'Preço',
      cell: (product: Product) => (
        <span className="font-medium">
          {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          }).format(product.price)}
        </span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      cell: (product: Product) => (
        <Badge variant={product.status === 'active' ? 'default' : 'secondary'}>
          {product.status === 'active' ? 'Ativo' : 'Inativo'}
        </Badge>
      )
    },
    { key: 'category', header: 'Categoria' },
    {
      key: 'actions',
      header: 'Ações',
      sortable: false,
      cell: (product: Product) => (
        <div className="flex space-x-2">
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(product);
            }}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(product);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <DataTable 
      data={products}
      columns={columns}
      title="Produtos"
      searchable
      paginated
      pageSize={10}
      onRowClick={(product) => console.log('Clicou em:', product)}
    />
  );
}
```

### Tabela com Estados de Loading e Vazio

```tsx
function OrdersTable() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        const response = await api.get('/orders');
        setOrders(response.data);
      } catch (error) {
        console.error('Erro ao carregar pedidos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const columns = [
    { key: 'id', header: 'Pedido #' },
    { key: 'customer', header: 'Cliente' },
    {
      key: 'total',
      header: 'Total',
      cell: (order) => (
        <span className="font-medium">
          {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          }).format(order.total)}
        </span>
      )
    },
    {
      key: 'date',
      header: 'Data',
      cell: (order) => new Date(order.date).toLocaleDateString('pt-BR')
    }
  ];

  return (
    <DataTable 
      data={orders}
      columns={columns}
      title="Pedidos"
      loading={loading}
      emptyMessage="Nenhum pedido encontrado"
      searchable
      searchPlaceholder="Buscar pedidos..."
      paginated
    />
  );
}
```

### Tabela com Paginação Customizada

```tsx
function CustomPaginationTable() {
  const [pageSize, setPageSize] = useState(20);
  const [data, setData] = useState([]);

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    // Lógica adicional se necessário
    console.log('Novo tamanho da página:', newPageSize);
  };

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nome' },
    { key: 'email', header: 'Email' },
  ];

  return (
    <DataTable 
      data={data}
      columns={columns}
      title="Lista Completa"
      paginated
      pageSize={pageSize}
      onPageSizeChange={handlePageSizeChange}
      searchable
    />
  );
}
```

### Tabela com Colunas Condicionais

```tsx
function ConditionalColumnsTable({ userRole }: { userRole: string }) {
  const baseColumns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nome' },
    { key: 'email', header: 'Email' },
  ];

  const adminColumns = [
    ...baseColumns,
    {
      key: 'actions',
      header: 'Ações',
      sortable: false,
      cell: (user) => (
        <div className="flex space-x-2">
          <Button size="sm" variant="outline">
            Editar
          </Button>
          <Button size="sm" variant="destructive">
            Excluir
          </Button>
        </div>
      )
    }
  ];

  const columns = userRole === 'admin' ? adminColumns : baseColumns;

  return (
    <DataTable 
      data={users}
      columns={columns}
      title={`Usuários (${userRole})`}
      searchable
      paginated
    />
  );
}
```

### Tabela com Filtros Avançados

```tsx
function AdvancedFiltersTable() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [data, setData] = useState([]);

  const filteredData = useMemo(() => {
    if (statusFilter === 'all') return data;
    return data.filter(item => item.status === statusFilter);
  }, [data, statusFilter]);

  const columns = [
    { key: 'id', header: 'ID' },
    { key: 'name', header: 'Nome' },
    {
      key: 'status',
      header: 'Status',
      cell: (item) => (
        <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
          {item.status}
        </Badge>
      )
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <label>Filtrar por status:</label>
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded px-3 py-1"
        >
          <option value="all">Todos</option>
          <option value="active">Ativo</option>
          <option value="inactive">Inativo</option>
        </select>
      </div>
      
      <DataTable 
        data={filteredData}
        columns={columns}
        title="Itens Filtrados"
        searchable
        paginated
      />
    </div>
  );
}
```

### Tabela Responsiva com Breakpoints

```tsx
function ResponsiveTable() {
  const columns = [
    { key: 'id', header: 'ID', className: 'w-16' },
    { key: 'name', header: 'Nome', className: 'min-w-[200px]' },
    { 
      key: 'email', 
      header: 'Email', 
      className: 'hidden md:table-cell min-w-[250px]' 
    },
    { 
      key: 'phone', 
      header: 'Telefone', 
      className: 'hidden lg:table-cell' 
    },
    {
      key: 'actions',
      header: 'Ações',
      className: 'w-32',
      sortable: false,
      cell: (user) => (
        <div className="flex space-x-1">
          <Button size="sm" variant="outline">
            <Edit className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <DataTable 
      data={users}
      columns={columns}
      title="Tabela Responsiva"
      searchable
      paginated
      className="overflow-x-auto"
    />
  );
}
```

## Props

### DataTableProps

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `data` | `T[]` | - | Array de dados a serem exibidos |
| `columns` | `ColumnDef<T>[]` | - | Definições das colunas |
| `className` | `string` | - | Classes CSS adicionais |
| `emptyMessage` | `string` | `"Nenhum item encontrado."` | Mensagem quando não há dados |
| `loading` | `boolean` | `false` | Estado de carregamento |
| `onRowClick` | `(item: T) => void` | - | Callback ao clicar em uma linha |
| `searchable` | `boolean` | `false` | Habilitar busca global |
| `searchPlaceholder` | `string` | `"Buscar..."` | Placeholder do campo de busca |
| `paginated` | `boolean` | `false` | Habilitar paginação |
| `pageSize` | `number` | `10` | Número de itens por página |
| `onPageSizeChange` | `(size: number) => void` | - | Callback mudança tamanho página |
| `title` | `string` | - | Título exibido no cabeçalho |
| `showHeader` | `boolean` | `true` | Mostrar cabeçalho do card |

### ColumnDef

| Propriedade | Tipo | Padrão | Descrição |
|-------------|------|--------|----------|
| `key` | `keyof T \| string` | - | Chave da propriedade do objeto |
| `header` | `string` | - | Texto do cabeçalho da coluna |
| `cell` | `(item: T) => ReactNode` | - | Função de renderização customizada |
| `className` | `string` | - | Classes CSS da coluna |
| `sortable` | `boolean` | `true` | Se a coluna pode ser ordenada |
| `filterable` | `boolean` | `true` | Se a coluna pode ser filtrada |
| `width` | `string` | - | Largura fixa da coluna |

## Funcionalidades

### Ordenação
- Clique no cabeçalho para ordenar
- Indicadores visuais de direção (↑↓)
- Suporte a ordenação múltipla
- Desabilitável por coluna

### Busca Global
- Busca em todas as colunas filtráveis
- Busca em tempo real
- Placeholder customizável
- Ícone de busca integrado

### Paginação
- Controles completos de navegação
- Seleção de tamanho da página
- Informações de página atual
- Botões primeira/última página
- Contador de itens selecionados

### Estados
- **Loading**: Exibe indicador de carregamento
- **Empty**: Mensagem customizável quando vazio
- **Error**: Tratamento de erros via props

## Casos de Uso Comuns

- ✅ Listagem de usuários
- ✅ Tabelas de produtos
- ✅ Relatórios de dados
- ✅ Dashboards administrativos
- ✅ Listagens com ações
- ✅ Tabelas de configuração
- ✅ Histórico de transações
- ✅ Logs do sistema

## Notas

- Baseado no TanStack Table v8
- Totalmente tipado com TypeScript
- Suporte completo a responsividade
- Integração nativa com shadcn/ui
- Performance otimizada para grandes datasets
- Acessibilidade incluída
- Customização flexível via props e CSS