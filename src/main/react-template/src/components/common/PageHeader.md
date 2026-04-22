# PageHeader

Componente de cabeçalho de página flexível e reutilizável, com suporte a ícones, descrições, ações personalizadas, toggle de visualização e filtros.

## Características

- ✅ Título e descrição customizáveis
- ✅ Ícone opcional no título
- ✅ Ações personalizadas (botões, dropdowns, etc.)
- ✅ Toggle de modo de visualização (tabela/cards)
- ✅ Botão de filtros opcional
- ✅ Layout responsivo
- ✅ Tipagem TypeScript completa
- ✅ Integração com shadcn/ui

## Dependências

```bash
npm install lucide-react
npm install @/components/ui/button
```

## Interface

```typescript
interface PageHeaderProps {
  title: string;                                    // Título da página (obrigatório)
  description?: string;                             // Descrição opcional
  icon?: ReactNode;                                // Ícone opcional para o título
  actions?: ReactNode;                             // Ações personalizadas (botões, etc.)
  showViewToggle?: boolean;                        // Mostrar toggle de visualização
  viewMode?: "table" | "cards";                   // Modo de visualização atual
  onViewModeChange?: (mode: "table" | "cards") => void; // Callback para mudança de modo
  onToggleFilters?: () => void;                    // Callback para toggle de filtros
}
```

## Uso Básico

```tsx
import { PageHeader } from '@/components/common/PageHeader';

function UsersPage() {
  return (
    <div className="container mx-auto p-6">
      <PageHeader 
        title="Usuários"
        description="Gerencie os usuários do sistema"
      />
      
      {/* Conteúdo da página */}
    </div>
  );
}
```

## Exemplos de Uso

### Com Ícone

```tsx
import { Users } from 'lucide-react';

function UsersPageWithIcon() {
  return (
    <PageHeader 
      title="Usuários"
      description="Gerencie todos os usuários do sistema"
      icon={<Users className="h-8 w-8 text-blue-600" />}
    />
  );
}
```

### Com Ações Personalizadas

```tsx
import { Plus, Download, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

function ProductsPage() {
  const actions = (
    <div className="flex gap-2">
      <Button variant="outline" size="sm">
        <Download className="h-4 w-4 mr-2" />
        Exportar
      </Button>
      
      <Button variant="outline" size="sm">
        <Settings className="h-4 w-4 mr-2" />
        Configurar
      </Button>
      
      <Button>
        <Plus className="h-4 w-4 mr-2" />
        Novo Produto
      </Button>
    </div>
  );

  return (
    <PageHeader 
      title="Produtos"
      description="Catálogo de produtos da empresa"
      icon={<Package className="h-8 w-8 text-green-600" />}
      actions={actions}
    />
  );
}
```

### Com Toggle de Visualização

```tsx
import { useState } from 'react';
import { FileText } from 'lucide-react';

function OrdersPage() {
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  return (
    <div>
      <PageHeader 
        title="Pedidos"
        description="Visualize e gerencie todos os pedidos"
        icon={<FileText className="h-8 w-8 text-purple-600" />}
        showViewToggle={true}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />
      
      {/* Renderização condicional baseada no viewMode */}
      {viewMode === "table" ? (
        <OrdersTable />
      ) : (
        <OrdersCards />
      )}
    </div>
  );
}
```

### Com Múltiplas Ações e Dropdown

```tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Edit, Trash, Archive } from 'lucide-react';

function AdvancedPage() {
  const actions = (
    <div className="flex items-center gap-2">
      {/* Botões principais */}
      <Button variant="outline" size="sm">
        <Filter className="h-4 w-4 mr-2" />
        Filtros
      </Button>
      
      <Button>
        <Plus className="h-4 w-4 mr-2" />
        Adicionar
      </Button>
      
      {/* Menu dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            <Edit className="h-4 w-4 mr-2" />
            Editar em Lote
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Archive className="h-4 w-4 mr-2" />
            Arquivar Selecionados
          </DropdownMenuItem>
          <DropdownMenuItem className="text-red-600">
            <Trash className="h-4 w-4 mr-2" />
            Excluir Selecionados
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );

  return (
    <PageHeader 
      title="Gerenciamento Avançado"
      description="Ferramentas avançadas de administração"
      icon={<Settings className="h-8 w-8 text-gray-600" />}
      actions={actions}
    />
  );
}
```

### Em Dashboard

```tsx
function DashboardPage() {
  const actions = (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm">
        <RefreshCw className="h-4 w-4 mr-2" />
        Atualizar
      </Button>
      
      <Button variant="outline" size="sm">
        <Calendar className="h-4 w-4 mr-2" />
        Período
      </Button>
      
      <Button variant="outline" size="sm">
        <Download className="h-4 w-4 mr-2" />
        Relatório
      </Button>
    </div>
  );

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard"
        description="Visão geral do sistema e métricas principais"
        icon={<BarChart3 className="h-8 w-8 text-blue-600" />}
        actions={actions}
      />
      
      {/* Cards de métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* StatCards */}
      </div>
    </div>
  );
}
```

### Com Estados Condicionais

```tsx
function ConditionalPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  
  const actions = (
    <div className="flex items-center gap-2">
      {selectedItems.length > 0 && (
        <>
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Editar ({selectedItems.length})
          </Button>
          
          <Button variant="destructive" size="sm">
            <Trash className="h-4 w-4 mr-2" />
            Excluir ({selectedItems.length})
          </Button>
        </>
      )}
      
      <Button disabled={isLoading}>
        {isLoading ? (
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
        ) : (
          <Plus className="h-4 w-4 mr-2" />
        )}
        {isLoading ? 'Carregando...' : 'Novo Item'}
      </Button>
    </div>
  );

  return (
    <PageHeader 
      title="Itens"
      description={`${selectedItems.length} item(ns) selecionado(s)`}
      actions={actions}
    />
  );
}
```

### Com Breadcrumbs

```tsx
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

function PageWithBreadcrumbs() {
  return (
    <div className="space-y-4">
      {/* Breadcrumbs */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/admin">Administração</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Usuários</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      {/* Page Header */}
      <PageHeader 
        title="Usuários"
        description="Gerencie os usuários do sistema"
        icon={<Users className="h-8 w-8 text-blue-600" />}
        actions={
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Novo Usuário
          </Button>
        }
      />
    </div>
  );
}
```

### Responsivo com Breakpoints

```tsx
function ResponsivePageHeader() {
  const actions = (
    <div className="flex items-center gap-2">
      {/* Botões visíveis apenas em telas maiores */}
      <div className="hidden md:flex items-center gap-2">
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Filtros
        </Button>
        
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
      </div>
      
      {/* Botão principal sempre visível */}
      <Button>
        <Plus className="h-4 w-4 mr-2" />
        <span className="hidden sm:inline">Novo Item</span>
        <span className="sm:hidden">Novo</span>
      </Button>
      
      {/* Menu mobile */}
      <div className="md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Filter className="h-4 w-4 mr-2" />
              Filtros
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Download className="h-4 w-4 mr-2" />
              Exportar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );

  return (
    <PageHeader 
      title="Produtos"
      description="Catálogo de produtos"
      actions={actions}
    />
  );
}
```

### Com Estatísticas no Título

```tsx
function PageWithStats() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [activeUsers, setActiveUsers] = useState(0);

  return (
    <PageHeader 
      title={
        <div className="flex items-center gap-4">
          <span>Usuários</span>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="secondary">{totalUsers} total</Badge>
            <Badge variant="default">{activeUsers} ativos</Badge>
          </div>
        </div>
      }
      description="Gerencie todos os usuários do sistema"
      icon={<Users className="h-8 w-8 text-blue-600" />}
    />
  );
}
```

## Props

| Prop | Tipo | Padrão | Obrigatório | Descrição |
|------|------|--------|-------------|----------|
| `title` | `string` | - | ✅ | Título da página |
| `description` | `string` | `undefined` | ❌ | Descrição opcional |
| `icon` | `ReactNode` | `undefined` | ❌ | Ícone para o título |
| `actions` | `ReactNode` | `undefined` | ❌ | Ações personalizadas (botões, etc.) |
| `showViewToggle` | `boolean` | `false` | ❌ | Mostrar toggle de visualização |
| `viewMode` | `"table" \| "cards"` | `"table"` | ❌ | Modo de visualização atual |
| `onViewModeChange` | `(mode: "table" \| "cards") => void` | `undefined` | ❌ | Callback para mudança de modo |
| `onToggleFilters` | `() => void` | `undefined` | ❌ | Callback para toggle de filtros |

## Layout e Estrutura

```tsx
<div className="flex justify-between items-center">
  {/* Lado esquerdo - Título e descrição */}
  <div>
    <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
      {icon}
      {title}
    </h1>
    {description && (
      <p className="text-muted-foreground">{description}</p>
    )}
  </div>
  
  {/* Lado direito - Ações */}
  <div className="flex gap-2">
    {/* Botão de filtros (deprecated) */}
    {/* Toggle de visualização */}
    {/* Ações personalizadas */}
  </div>
</div>
```

## Funcionalidades

### Toggle de Visualização
- Alterna entre modos "table" e "cards"
- Ícones: `List` para tabela, `LayoutGrid` para cards
- Callback `onViewModeChange` para controle externo

### Ações Personalizadas
- Aceita qualquer `ReactNode`
- Posicionamento automático à direita
- Flexibilidade total para botões, dropdowns, etc.

### Responsividade
- Layout flexível que se adapta ao conteúdo
- Título e ações se ajustam automaticamente
- Suporte a breakpoints personalizados

## Casos de Uso Comuns

- ✅ Cabeçalhos de páginas de listagem
- ✅ Dashboards e painéis
- ✅ Páginas de administração
- ✅ Catálogos e inventários
- ✅ Relatórios e analytics
- ✅ Configurações e preferências
- ✅ Páginas de gerenciamento

## Notas

- Componente totalmente flexível e customizável
- Suporte completo a temas dark/light
- Prop `onToggleFilters` disponível para controle de filtros
- Use a prop `actions` para máxima flexibilidade
- Título suporta tanto string quanto ReactNode
- Layout responsivo por padrão
- Integração perfeita com shadcn/ui components