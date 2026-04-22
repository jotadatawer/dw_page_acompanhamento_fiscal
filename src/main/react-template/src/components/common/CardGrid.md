# CardGrid

Componente genérico para exibir dados em formato de grid responsivo usando cards. Suporta diferentes números de colunas e estados de loading/empty.

## Características

- ✅ Grid responsivo com 1-6 colunas
- ✅ Genérico com TypeScript
- ✅ Estados de loading e empty
- ✅ Função de renderização customizável
- ✅ Breakpoints responsivos automáticos
- ✅ Mensagem de empty customizável

## Dependências

### Componentes UI necessários (shadcn/ui):

```bash
npx shadcn-ui@latest add card
```

### Utilitários necessários:

```typescript
// lib/utils.ts - função cn para merge de classes
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

## Interface

```typescript
interface CardGridProps<T> {
  data: T[];                                    // Array de dados para renderizar
  renderCard: (item: T, index: number) => ReactNode; // Função para renderizar cada card
  className?: string;                           // Classes CSS adicionais
  emptyMessage?: string;                        // Mensagem quando não há dados
  loading?: boolean;                            // Estado de carregamento
  columns?: 1 | 2 | 3 | 4 | 5 | 6;            // Número de colunas no desktop
}
```

## Uso Básico

```tsx
import CardGrid from '@/components/common/CardGrid';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

function ProductsGrid() {
  const products: Product[] = [
    { id: '1', name: 'Produto 1', price: 99.90, description: 'Descrição do produto 1' },
    { id: '2', name: 'Produto 2', price: 149.90, description: 'Descrição do produto 2' },
    // ... mais produtos
  ];

  const renderProductCard = (product: Product, index: number) => (
    <Card key={product.id} className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle>{product.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-2">{product.description}</p>
        <p className="text-lg font-semibold text-green-600">
          R$ {product.price.toFixed(2)}
        </p>
      </CardContent>
    </Card>
  );

  return (
    <CardGrid
      data={products}
      renderCard={renderProductCard}
      columns={3}
      emptyMessage="Nenhum produto encontrado"
    />
  );
}
```

## Exemplos Avançados

### Com Estado de Loading

```tsx
function ProductsWithLoading() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <CardGrid
      data={products}
      renderCard={renderProductCard}
      loading={loading}
      columns={4}
    />
  );
}
```

### Grid de Usuários

```tsx
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'user' | 'moderator';
  status: 'active' | 'inactive';
}

function UsersGrid() {
  const [users, setUsers] = useState<User[]>([]);

  const renderUserCard = (user: User) => (
    <Card key={user.id}>
      <CardContent className="p-6">
        <div className="flex items-center space-x-4">
          <Avatar>
            <AvatarImage src={user.avatar} />
            <AvatarFallback>
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="font-semibold">{user.name}</h3>
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <div className="flex gap-2 mt-2">
              <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                {user.status}
              </Badge>
              <Badge variant="outline">{user.role}</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <CardGrid
      data={users}
      renderCard={renderUserCard}
      columns={2}
      emptyMessage="Nenhum usuário encontrado"
      className="max-w-4xl mx-auto"
    />
  );
}
```

### Grid de Estatísticas

```tsx
import { TrendingUp, TrendingDown, DollarSign, Users } from 'lucide-react';

interface Stat {
  id: string;
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
}

function StatsGrid() {
  const stats: Stat[] = [
    {
      id: '1',
      title: 'Receita Total',
      value: 'R$ 45.231,89',
      change: 12.5,
      icon: <DollarSign className="h-6 w-6" />
    },
    {
      id: '2',
      title: 'Usuários Ativos',
      value: '2.350',
      change: -3.2,
      icon: <Users className="h-6 w-6" />
    },
    // ... mais estatísticas
  ];

  const renderStatCard = (stat: Stat) => (
    <Card key={stat.id}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </p>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
          <div className="text-muted-foreground">
            {stat.icon}
          </div>
        </div>
        <div className="flex items-center mt-4">
          {stat.change > 0 ? (
            <TrendingUp className="h-4 w-4 text-green-600" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-600" />
          )}
          <span className={`ml-1 text-sm ${
            stat.change > 0 ? 'text-green-600' : 'text-red-600'
          }`}>
            {Math.abs(stat.change)}%
          </span>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <CardGrid
      data={stats}
      renderCard={renderStatCard}
      columns={4}
    />
  );
}
```

## Breakpoints Responsivos

| Colunas | Classes CSS Aplicadas |
|---------|----------------------|
| 1 | `grid-cols-1` |
| 2 | `grid-cols-1 md:grid-cols-2` |
| 3 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` |
| 4 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4` |
| 5 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5` |
| 6 | `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6` |

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `data` | `T[]` | - | Array de dados para renderizar |
| `renderCard` | `(item: T, index: number) => ReactNode` | - | Função para renderizar cada card |
| `className` | `string` | - | Classes CSS adicionais para o container |
| `emptyMessage` | `string` | `"Nenhum item encontrado."` | Mensagem exibida quando não há dados |
| `loading` | `boolean` | `false` | Estado de carregamento |
| `columns` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `3` | Número de colunas no desktop |

## Estados

### Loading
Quando `loading={true}`, exibe um card centralizado com mensagem "Carregando...".

### Empty
Quando `data.length === 0` e não está loading, exibe um card centralizado com a `emptyMessage`.

### Populated
Quando há dados, renderiza o grid responsivo com os cards.

## Notas

- O componente é totalmente genérico e pode ser usado com qualquer tipo de dados
- A função `renderCard` recebe o item e o índice, permitindo renderização customizada
- O grid usa `gap-6` entre os cards por padrão
- Estados de loading e empty são renderizados como cards centralizados
- O componente é responsivo por padrão, adaptando-se a diferentes tamanhos de tela