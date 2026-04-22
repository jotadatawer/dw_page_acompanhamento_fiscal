# StatCard Component

O `StatCard` é um componente React para exibir estatísticas e métricas de forma visual e organizada. Ele apresenta informações numéricas com título, descrição, ícone opcional e indicadores de tendência.

## Características

- **Design limpo**: Layout em card com cabeçalho e conteúdo bem estruturados
- **Ícone customizável**: Suporte a qualquer ícone React como ReactNode
- **Indicador de tendência**: Exibe valores com direção (alta/baixa) e cores apropriadas
- **Tipografia hierárquica**: Título pequeno, valor em destaque, descrição secundária
- **Suporte a temas**: Cores que se adaptam ao modo claro/escuro
- **Customização flexível**: Classes CSS personalizáveis para card e valor
- **Tipagem TypeScript**: Interface bem definida com props opcionais
- **Integração shadcn/ui**: Utiliza componentes Card do sistema de design

## Dependências

```typescript
import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
```

## Interface

```typescript
interface StatCardProps {
  title: string;                    // Título da estatística
  value: string | number;           // Valor principal a ser exibido
  description?: string;             // Descrição adicional (opcional)
  icon?: ReactNode;                 // Ícone para o cabeçalho (opcional)
  trend?: {                         // Indicador de tendência (opcional)
    value: string;                  // Valor da tendência (ex: "+12%")
    direction: "up" | "down";       // Direção da tendência
  };
  className?: string;               // Classes CSS para o card
  valueClassName?: string;          // Classes CSS para o valor
}
```

## Exemplos de Uso

### Uso Básico
```tsx
import StatCard from '@/components/common/StatCard';

function Dashboard() {
  return (
    <StatCard
      title="Total de Vendas"
      value="R$ 45.231"
      description="Últimos 30 dias"
    />
  );
}
```

### Com Ícone e Tendência
```tsx
import { TrendingUp, DollarSign } from 'lucide-react';

function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <StatCard
        title="Receita Total"
        value="R$ 45.231"
        description="Últimos 30 dias"
        icon={<DollarSign />}
        trend={{
          value: "+20.1%",
          direction: "up"
        }}
      />
      
      <StatCard
        title="Pedidos"
        value={1.234}
        description="Este mês"
        icon={<TrendingUp />}
        trend={{
          value: "-5.2%",
          direction: "down"
        }}
      />
    </div>
  );
}
```

### Customização de Estilos
```tsx
function CustomStatCard() {
  return (
    <StatCard
      title="Conversão"
      value="3.2%"
      description="Taxa de conversão"
      className="border-blue-200 bg-blue-50"
      valueClassName="text-blue-600"
      trend={{
        value: "+0.5%",
        direction: "up"
      }}
    />
  );
}
```

### Grid de Estatísticas
```tsx
import { Users, ShoppingCart, CreditCard, Activity } from 'lucide-react';

function StatsOverview() {
  const stats = [
    {
      title: "Total de Usuários",
      value: "2.350",
      description: "+180 novos usuários",
      icon: <Users />,
      trend: { value: "+12%", direction: "up" as const }
    },
    {
      title: "Vendas",
      value: "R$ 12.234",
      description: "Últimas 24h",
      icon: <CreditCard />,
      trend: { value: "+19%", direction: "up" as const }
    },
    {
      title: "Pedidos",
      value: "89",
      description: "Hoje",
      icon: <ShoppingCart />,
      trend: { value: "-3%", direction: "down" as const }
    },
    {
      title: "Taxa Ativa",
      value: "73%",
      description: "Usuários ativos",
      icon: <Activity />,
      trend: { value: "+2%", direction: "up" as const }
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
}
```

### Com Formatação de Números
```tsx
function FormattedStats() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  return (
    <StatCard
      title="Faturamento"
      value={formatCurrency(45231.50)}
      description="Acumulado no mês"
      trend={{
        value: "+15.3%",
        direction: "up"
      }}
    />
  );
}
```

### Estados Condicionais
```tsx
function ConditionalStatCard({ isLoading, error, data }: any) {
  if (isLoading) {
    return (
      <StatCard
        title="Carregando..."
        value="---"
        className="animate-pulse"
      />
    );
  }

  if (error) {
    return (
      <StatCard
        title="Erro"
        value="N/A"
        description="Falha ao carregar dados"
        className="border-red-200 bg-red-50"
        valueClassName="text-red-600"
      />
    );
  }

  return (
    <StatCard
      title={data.title}
      value={data.value}
      description={data.description}
      trend={data.trend}
    />
  );
}
```

## Props

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|----------|
| `title` | `string` | ✅ | Título da estatística |
| `value` | `string \| number` | ✅ | Valor principal a ser exibido |
| `description` | `string` | ❌ | Descrição adicional ou contexto |
| `icon` | `ReactNode` | ❌ | Ícone para exibir no cabeçalho |
| `trend` | `object` | ❌ | Objeto com valor e direção da tendência |
| `trend.value` | `string` | ❌ | Texto da tendência (ex: "+12%") |
| `trend.direction` | `"up" \| "down"` | ❌ | Direção da tendência para coloração |
| `className` | `string` | ❌ | Classes CSS adicionais para o card |
| `valueClassName` | `string` | ❌ | Classes CSS adicionais para o valor |

## Layout e Estrutura

### Cabeçalho
- **Título**: Texto pequeno e médio peso à esquerda
- **Ícone**: Ícone pequeno (4x4) à direita com cor muted
- **Layout**: Flexbox row com espaçamento entre elementos

### Conteúdo
- **Valor**: Texto grande (2xl) e negrito
- **Descrição + Tendência**: Texto pequeno com cor muted
- **Cores da Tendência**:
  - **Up**: Verde (green-600/green-400)
  - **Down**: Vermelho (red-600/red-400)

## Funcionalidades

### Indicador de Tendência
- Exibe valor da tendência com cor baseada na direção
- Suporte a modo claro e escuro
- Posicionamento inline com a descrição

### Customização
- Classes CSS personalizáveis para card e valor
- Suporte completo ao sistema de temas
- Integração com utilitário `cn` para merge de classes

### Responsividade
- Layout flexível que se adapta ao container
- Funciona bem em grids responsivos
- Texto e espaçamentos otimizados para diferentes tamanhos

## Casos de Uso Comuns

- **Dashboards**: Exibição de KPIs e métricas principais
- **Relatórios**: Apresentação de dados estatísticos
- **Analytics**: Visualização de tendências e performance
- **Painéis administrativos**: Resumos executivos
- **Monitoramento**: Status e métricas em tempo real
- **E-commerce**: Estatísticas de vendas e conversão

## Notas

- O componente utiliza o sistema de cards do shadcn/ui para consistência visual
- As cores de tendência são otimizadas para acessibilidade em ambos os temas
- O valor aceita tanto string quanto number para flexibilidade de formatação
- A descrição e tendência são opcionais e podem ser usadas independentemente
- O ícone deve ser um componente React válido (ex: Lucide React icons)