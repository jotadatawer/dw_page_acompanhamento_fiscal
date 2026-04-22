# StatusBadge Component

O `StatusBadge` é um componente React para exibir status e estados de forma visual e consistente. Ele automaticamente aplica cores e estilos apropriados baseados no tipo de status fornecido.

## Características

- **Mapeamento automático de cores**: Cores predefinidas baseadas no significado do status
- **Suporte a múltiplos status**: Ampla gama de status pré-configurados
- **Temas claro/escuro**: Cores otimizadas para ambos os modos
- **Flexibilidade**: Aceita qualquer string além dos tipos predefinidos
- **Customização**: Classes CSS personalizáveis
- **Tipagem TypeScript**: Interface bem definida com tipos de status
- **Integração shadcn/ui**: Utiliza componente Badge do sistema de design
- **Acessibilidade**: Cores com contraste adequado

## Dependências

```typescript
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
```

## Interface

```typescript
type StatusType = 
  | "Ativo" | "Inativo" | "Pendente" | "Aprovado" | "Rejeitado" 
  | "Vencido" | "Em Andamento" | "Concluído" | "Cancelado"
  | "Disponível" | "Processando" | "Erro" | "Atrasado"
  | "Alta" | "Média" | "Baixa";

interface StatusBadgeProps {
  status: StatusType | string;      // Status a ser exibido
  className?: string;               // Classes CSS adicionais
}
```

## Mapeamento de Cores

### Status Positivos (Verde)
- **Ativo**, **Aprovado**, **Concluído**, **Disponível**
- Cor: `text-green-800 bg-green-100 dark:bg-green-900/20 dark:text-green-400`

### Status de Atenção (Amarelo)
- **Pendente**, **Em Andamento**, **Processando**, **Média**
- Cor: `text-yellow-800 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400`

### Status Negativos (Vermelho)
- **Inativo**, **Rejeitado**, **Vencido**, **Cancelado**, **Erro**, **Atrasado**, **Alta**
- Cor: `text-red-800 bg-red-100 dark:bg-red-900/20 dark:text-red-400`

### Status de Prioridade Baixa (Azul)
- **Baixa**
- Cor: `text-blue-800 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400`

### Status Neutros (Cinza)
- Qualquer status não mapeado
- Cor: `bg-muted text-muted-foreground`

## Exemplos de Uso

### Uso Básico
```tsx
import StatusBadge from '@/components/common/StatusBadge';

function UserStatus() {
  return (
    <div className="flex gap-2">
      <StatusBadge status="Ativo" />
      <StatusBadge status="Pendente" />
      <StatusBadge status="Inativo" />
    </div>
  );
}
```

### Em Tabelas
```tsx
function UsersTable() {
  const users = [
    { id: 1, name: "João", status: "Ativo" },
    { id: 2, name: "Maria", status: "Pendente" },
    { id: 3, name: "Pedro", status: "Inativo" }
  ];

  return (
    <table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>
              <StatusBadge status={user.status} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

### Status de Pedidos
```tsx
function OrderStatus({ order }: { order: any }) {
  return (
    <div className="flex items-center gap-2">
      <span>Pedido #{order.id}</span>
      <StatusBadge status={order.status} />
    </div>
  );
}

// Uso
<OrderStatus order={{ id: "12345", status: "Em Andamento" }} />
<OrderStatus order={{ id: "12346", status: "Concluído" }} />
<OrderStatus order={{ id: "12347", status: "Cancelado" }} />
```

### Prioridades
```tsx
function TaskPriority({ task }: { task: any }) {
  return (
    <div className="flex items-center justify-between">
      <span>{task.title}</span>
      <StatusBadge status={task.priority} />
    </div>
  );
}

// Uso
<TaskPriority task={{ title: "Tarefa Urgente", priority: "Alta" }} />
<TaskPriority task={{ title: "Tarefa Normal", priority: "Média" }} />
<TaskPriority task={{ title: "Tarefa Simples", priority: "Baixa" }} />
```

### Status Customizados
```tsx
function CustomStatus() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="Aguardando Pagamento" />
      <StatusBadge status="Em Produção" />
      <StatusBadge status="Enviado" />
      <StatusBadge status="Entregue" />
    </div>
  );
}
```

### Com Customização de Estilo
```tsx
function StyledStatusBadge() {
  return (
    <div className="space-y-2">
      <StatusBadge 
        status="Ativo" 
        className="font-bold text-xs" 
      />
      
      <StatusBadge 
        status="Erro" 
        className="animate-pulse" 
      />
      
      <StatusBadge 
        status="Processando" 
        className="border-2" 
      />
    </div>
  );
}
```

### Lista de Status
```tsx
function StatusList() {
  const statuses = [
    "Ativo", "Inativo", "Pendente", "Aprovado", "Rejeitado",
    "Em Andamento", "Concluído", "Cancelado", "Processando",
    "Erro", "Alta", "Média", "Baixa"
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {statuses.map(status => (
        <div key={status} className="flex items-center gap-2">
          <StatusBadge status={status} />
          <span className="text-sm">{status}</span>
        </div>
      ))}
    </div>
  );
}
```

### Status Dinâmico
```tsx
function DynamicStatus({ data }: { data: any }) {
  const getStatus = () => {
    if (data.isActive) return "Ativo";
    if (data.isPending) return "Pendente";
    if (data.hasError) return "Erro";
    return "Inativo";
  };

  return (
    <StatusBadge status={getStatus()} />
  );
}
```

### Com Tooltip
```tsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

function StatusWithTooltip({ status, description }: { status: string, description: string }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger>
          <StatusBadge status={status} />
        </TooltipTrigger>
        <TooltipContent>
          <p>{description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// Uso
<StatusWithTooltip 
  status="Em Andamento" 
  description="Processamento iniciado há 2 horas" 
/>
```

## Props

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|----------|
| `status` | `StatusType \| string` | ✅ | Status a ser exibido |
| `className` | `string` | ❌ | Classes CSS adicionais |

## Funções Internas

### `getStatusVariant(status: string)`
Retorna a variante do Badge baseada no status:
- `'default'`: Para status positivos
- `'secondary'`: Para status de atenção
- `'destructive'`: Para status negativos
- `'outline'`: Para status neutros

### `getStatusColor(status: string)`
Retorna as classes CSS específicas de cor baseadas no status, incluindo suporte a modo escuro.

## Variantes de Badge

- **default**: Verde - status positivos
- **secondary**: Amarelo - status de atenção
- **destructive**: Vermelho - status negativos
- **outline**: Cinza - status neutros

## Casos de Uso Comuns

- **Tabelas de dados**: Status de registros, usuários, pedidos
- **Dashboards**: Indicadores de estado em cards e métricas
- **Listas**: Status de itens em listas e grids
- **Formulários**: Feedback visual de validação
- **Workflows**: Estados de processos e aprovações
- **Prioridades**: Níveis de importância em tarefas
- **Monitoramento**: Status de sistemas e serviços
- **E-commerce**: Estados de pedidos e produtos

## Notas

- O componente é case-insensitive (não diferencia maiúsculas/minúsculas)
- Status não mapeados recebem estilo neutro automaticamente
- As cores são otimizadas para acessibilidade em ambos os temas
- Utiliza o sistema de Badge do shadcn/ui para consistência
- Suporte completo a customização via className
- Pode ser usado com qualquer string, não apenas os tipos predefinidos