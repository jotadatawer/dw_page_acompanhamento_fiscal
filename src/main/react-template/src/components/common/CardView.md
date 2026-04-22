# CardView

Componente avançado para exibir dados em formato de cards com busca integrada, paginação, ações por item e layouts flexíveis. Ideal para dashboards e listagens de dados.

## Características

- ✅ Busca integrada com campo de pesquisa
- ✅ Paginação completa com controles
- ✅ Ações por card via dropdown menu
- ✅ Layouts flexíveis (lista ou grid)
- ✅ Badges e status personalizáveis
- ✅ Estados empty com mensagens customizáveis
- ✅ Campos com ícones e valores formatados
- ✅ Responsivo com diferentes números de colunas

## Dependências

```bash
npm install lucide-react
```

### Componentes UI necessários (shadcn/ui):

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add input
```

### Componentes internos necessários:

- `StatusBadge` - Componente para exibir status

## Interfaces

```typescript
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
    icon: React.ReactNode;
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
```

## Uso Básico

```tsx
import CardView from '@/components/common/CardView';
import { User, Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

function UsersCardView() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const users = [
    {
      id: '1',
      title: 'João Silva',
      subtitle: 'Desenvolvedor Frontend',
      icon: <User className="h-4 w-4" />,
      fields: [
        {
          icon: <Mail className="h-4 w-4" />,
          label: 'Email',
          value: 'joao@empresa.com'
        },
        {
          icon: <Phone className="h-4 w-4" />,
          label: 'Telefone',
          value: '(11) 99999-9999'
        },
        {
          icon: <MapPin className="h-4 w-4" />,
          label: 'Localização',
          value: 'São Paulo, SP'
        }
      ],
      status: 'active',
      actions: [
        {
          label: 'Editar',
          onClick: () => console.log('Editar usuário'),
          icon: <Edit className="h-4 w-4" />
        },
        {
          label: 'Excluir',
          onClick: () => console.log('Excluir usuário'),
          variant: 'destructive' as const,
          icon: <Trash2 className="h-4 w-4" />
        }
      ]
    }
    // ... mais usuários
  ];

  return (
    <CardView
      title="Usuários"
      items={users}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      searchPlaceholder="Buscar usuários..."
      emptyMessage="Nenhum usuário encontrado"
      emptyDescription="Tente ajustar os filtros de busca"
    />
  );
}
```

## Exemplos Avançados

### Com Paginação

```tsx
function PaginatedCardView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [pageSize, setPageSize] = useState(12);

  return (
    <CardView
      title="Produtos"
      items={products}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      paginated={true}
      pageSize={pageSize}
      onPageSizeChange={setPageSize}
      cardsPerRow={3}
    />
  );
}
```

### Layout em Grid

```tsx
function GridLayoutExample() {
  const items = [
    {
      id: '1',
      title: 'Produto Premium',
      subtitle: 'Categoria: Eletrônicos',
      fields: [
        { label: 'SKU', value: 'PRD-001' },
        { label: 'Estoque', value: '150 unidades' },
        { label: 'Categoria', value: 'Eletrônicos' },
        { label: 'Fornecedor', value: 'TechCorp' }
      ],
      value: {
        amount: 'R$ 1.299,90',
        icon: <DollarSign className="h-4 w-4" />,
        className: 'text-green-600'
      },
      status: 'available'
    }
  ];

  return (
    <CardView
      title="Produtos"
      items={items}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      useGridLayout={true}        // Layout em grid para os campos
      firstFullWidth={true}       // Primeiro campo ocupa largura total
      cardsPerRow={2}            // 2 cards por linha
    />
  );
}
```

### Com Badges e Valores

```tsx
import { Badge } from '@/components/ui/badge';

function OrdersCardView() {
  const orders = [
    {
      id: '1',
      title: 'Pedido #12345',
      subtitle: 'Cliente: Maria Santos',
      icon: <ShoppingCart className="h-4 w-4" />,
      fields: [
        {
          icon: <Calendar className="h-4 w-4" />,
          label: 'Data',
          value: '15/01/2024'
        },
        {
          icon: <Package className="h-4 w-4" />,
          label: 'Itens',
          value: '3 produtos'
        }
      ],
      value: {
        amount: 'R$ 459,90',
        icon: <DollarSign className="h-4 w-4" />,
        className: 'text-green-600'
      },
      status: 'delivered',
      badges: [
        {
          content: <Badge variant="secondary">Expresso</Badge>,
          className: 'mb-1'
        },
        {
          content: <Badge variant="outline">Pago</Badge>
        }
      ],
      description: 'Pedido entregue com sucesso. Cliente satisfeito com a qualidade dos produtos.',
      actions: [
        {
          label: 'Ver Detalhes',
          onClick: () => navigate(`/orders/1`),
          icon: <Eye className="h-4 w-4" />
        },
        {
          label: 'Reembolsar',
          onClick: () => handleRefund('1'),
          variant: 'destructive' as const,
          icon: <RefreshCw className="h-4 w-4" />
        }
      ]
    }
  ];

  return (
    <CardView
      title="Pedidos Recentes"
      items={orders}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      emptyIcon={<ShoppingCart className="h-12 w-12" />}
      paginated={true}
    />
  );
}
```

### Dashboard de Estatísticas

```tsx
function StatsCardView() {
  const stats = [
    {
      id: '1',
      title: 'Receita Total',
      subtitle: 'Últimos 30 dias',
      icon: <TrendingUp className="h-4 w-4" />,
      fields: [
        {
          label: 'Crescimento',
          value: '+12.5%',
          className: 'text-green-600'
        },
        {
          label: 'Meta',
          value: 'R$ 50.000,00'
        }
      ],
      value: {
        amount: 'R$ 45.231,89',
        icon: <DollarSign className="h-4 w-4" />,
        className: 'text-2xl font-bold text-green-600'
      },
      badges: [
        {
          content: <Badge className="bg-green-100 text-green-800">↗ +12.5%</Badge>
        }
      ]
    }
  ];

  return (
    <CardView
      title="Métricas de Performance"
      items={stats}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      cardsPerRow={4}
      useGridLayout={true}
    />
  );
}
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `title` | `string` | - | Título da seção |
| `items` | `CardItem[]` | - | Array de itens para exibir |
| `searchTerm` | `string` | - | Termo de busca atual |
| `onSearchChange` | `(value: string) => void` | - | Callback para mudanças na busca |
| `searchPlaceholder` | `string` | `"Buscar..."` | Placeholder do campo de busca |
| `emptyMessage` | `string` | `"Nenhum item encontrado"` | Mensagem quando não há itens |
| `emptyDescription` | `string` | `"Tente ajustar os filtros de busca"` | Descrição do estado empty |
| `emptyIcon` | `React.ReactNode` | - | Ícone para o estado empty |
| `className` | `string` | `""` | Classes CSS adicionais |
| `paginated` | `boolean` | `false` | Habilita paginação |
| `pageSize` | `number` | `12` | Itens por página |
| `onPageSizeChange` | `(pageSize: number) => void` | - | Callback para mudança do tamanho da página |
| `useGridLayout` | `boolean` | `false` | Layout em grid para os campos |
| `firstFullWidth` | `boolean` | `false` | Primeiro campo ocupa largura total |
| `cardsPerRow` | `number` | `1` | Número de cards por linha |

## Estrutura do CardItem

### Campos Obrigatórios
- `id`: Identificador único
- `title`: Título principal do card
- `fields`: Array de campos para exibir

### Campos Opcionais
- `subtitle`: Subtítulo do card
- `icon`: Ícone do card
- `value`: Valor monetário ou numérico destacado
- `status`: Status para o StatusBadge
- `actions`: Ações disponíveis no dropdown
- `description`: Descrição adicional
- `badges`: Badges personalizados

## Layouts Responsivos

| cardsPerRow | Classes CSS Aplicadas |
|-------------|----------------------|
| 1 | `grid-cols-1` |
| 2 | `grid-cols-1 md:grid-cols-2` |
| 3 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` |
| 4 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` |

## Funcionalidades

### Busca
- Campo de busca integrado no cabeçalho
- Contador de itens dinâmico
- Placeholder customizável

### Paginação
- Controles completos (primeira, anterior, próxima, última)
- Seletor de itens por página (6, 12, 18, 24, 30)
- Informações de paginação
- Reset automático ao mudar filtros

### Ações
- Dropdown menu por card
- Suporte a ícones
- Variantes (default, destructive)
- Visibilidade no hover

### Estados
- **Loading**: Gerenciado externamente
- **Empty**: Mensagem e ícone customizáveis
- **Populated**: Grid responsivo com cards

## Notas

- O componente não gerencia o estado de busca internamente
- A paginação reseta automaticamente quando os itens mudam
- Ações destrutivas aparecem em vermelho
- O StatusBadge deve ser implementado separadamente
- Suporta tanto layouts de lista quanto grid para os campos
- Responsivo por padrão com breakpoints otimizados