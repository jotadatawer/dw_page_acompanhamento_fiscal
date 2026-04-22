# NewItemButton

Componente de botão simples e reutilizável para adicionar novos itens, com ícone de "+" e navegação integrada via React Router.

## Características

- ✅ Design minimalista e focado
- ✅ Ícone "+" universalmente reconhecido
- ✅ Navegação automática via React Router
- ✅ Tamanho de ícone otimizado
- ✅ Reutilizável em qualquer contexto
- ✅ TypeScript tipado

## Dependências

```bash
npm install lucide-react react-router-dom
npm install @/components/ui/button
```

## Interface

```typescript
interface NewItemButtonProps {
  redirectRoute: string; // Rota de destino para criação do novo item
}
```

## Uso Básico

```tsx
import { NewItemButton } from '@/components/common/NewItemButton';

function UsersPage() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold">Usuários</h1>
      <NewItemButton redirectRoute="/users/new" />
    </div>
  );
}
```

## Exemplos de Uso

### Em Cabeçalhos de Páginas

```tsx
function ProductsPage() {
  return (
    <div className="container mx-auto p-6">
      {/* Cabeçalho com botão de adicionar */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Produtos</h1>
          <p className="text-muted-foreground">Gerencie o catálogo de produtos</p>
        </div>
        <NewItemButton redirectRoute="/products/create" />
      </div>
      
      {/* Lista de produtos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Cards de produtos */}
      </div>
    </div>
  );
}
```

### Em Barras de Ferramentas

```tsx
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

function OrdersToolbar() {
  return (
    <div className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar pedidos..." 
            className="pl-8 w-64"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4 mr-2" />
          Filtros
        </Button>
      </div>
      
      <NewItemButton redirectRoute="/orders/new" />
    </div>
  );
}
```

### Em Cards Vazios

```tsx
function EmptyStateWithButton({ title, description, createRoute }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
        <Package className="h-8 w-8 text-muted-foreground" />
      </div>
      
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-md">{description}</p>
      
      <NewItemButton redirectRoute={createRoute} />
    </div>
  );
}

// Uso
function ProductsEmptyState() {
  return (
    <EmptyStateWithButton 
      title="Nenhum produto cadastrado"
      description="Comece adicionando seu primeiro produto ao catálogo"
      createRoute="/products/new"
    />
  );
}
```

### Em Listas com Múltiplos Botões

```tsx
function TasksHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-xl font-semibold">Minhas Tarefas</h2>
      
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm">
          <Download className="h-4 w-4 mr-2" />
          Exportar
        </Button>
        
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4 mr-2" />
          Configurar
        </Button>
        
        <NewItemButton redirectRoute="/tasks/create" />
      </div>
    </div>
  );
}
```

### Em Modais e Dialogs

```tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

function QuickActionsModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Ações Rápidas</Button>
      </DialogTrigger>
      
      <DialogContent>
        <DialogHeader>
          <DialogTitle>O que você gostaria de criar?</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col items-center p-4 border rounded-lg">
            <Users className="h-8 w-8 mb-2 text-blue-500" />
            <span className="text-sm font-medium mb-2">Novo Usuário</span>
            <NewItemButton redirectRoute="/users/new" />
          </div>
          
          <div className="flex flex-col items-center p-4 border rounded-lg">
            <Package className="h-8 w-8 mb-2 text-green-500" />
            <span className="text-sm font-medium mb-2">Novo Produto</span>
            <NewItemButton redirectRoute="/products/new" />
          </div>
          
          <div className="flex flex-col items-center p-4 border rounded-lg">
            <FileText className="h-8 w-8 mb-2 text-purple-500" />
            <span className="text-sm font-medium mb-2">Novo Relatório</span>
            <NewItemButton redirectRoute="/reports/new" />
          </div>
          
          <div className="flex flex-col items-center p-4 border rounded-lg">
            <Calendar className="h-8 w-8 mb-2 text-orange-500" />
            <span className="text-sm font-medium mb-2">Novo Evento</span>
            <NewItemButton redirectRoute="/events/new" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

### Em Tabelas (DataTable)

```tsx
function UsersTable() {
  const columns = [
    { key: 'name', header: 'Nome' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Função' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Usuários</h2>
        <NewItemButton redirectRoute="/users/create" />
      </div>
      
      <DataTable 
        data={users}
        columns={columns}
        searchable
        paginated
      />
    </div>
  );
}
```

### Versão Customizada com Texto

```tsx
// Versão estendida do componente original
function NewItemButtonWithText({ 
  redirectRoute, 
  text = "Adicionar",
  showIcon = true,
  variant = "default",
  size = "default"
}) {
  const navigate = useNavigate();

  return (
    <Button 
      type="button" 
      onClick={() => navigate(redirectRoute)}
      variant={variant}
      size={size}
    >
      {showIcon && <PlusIcon className="h-4 w-4 mr-2" />}
      {text}
    </Button>
  );
}

// Uso
function CustomButtons() {
  return (
    <div className="space-x-2">
      <NewItemButtonWithText 
        redirectRoute="/users/new" 
        text="Novo Usuário"
      />
      
      <NewItemButtonWithText 
        redirectRoute="/products/new" 
        text="Adicionar Produto"
        variant="outline"
      />
      
      <NewItemButtonWithText 
        redirectRoute="/categories/new" 
        text="Nova Categoria"
        variant="secondary"
        size="sm"
      />
    </div>
  );
}
```

### Em Layouts de Dashboard

```tsx
function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            
            <NewItemButton redirectRoute="/quick-add" />
            
            <Button variant="outline" size="sm">
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>
      
      {/* Content */}
      <main className="container mx-auto p-6">
        {/* Dashboard content */}
      </main>
    </div>
  );
}
```

### Floating Action Button (FAB)

```tsx
function FloatingNewItemButton({ redirectRoute }) {
  const navigate = useNavigate();

  return (
    <Button
      onClick={() => navigate(redirectRoute)}
      size="icon"
      className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow z-50"
    >
      <PlusIcon className="h-6 w-6" />
    </Button>
  );
}

// Uso em páginas móveis
function MobilePage() {
  return (
    <div className="pb-20"> {/* Espaço para o FAB */}
      {/* Conteúdo da página */}
      
      <FloatingNewItemButton redirectRoute="/items/new" />
    </div>
  );
}
```

## Props

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|----------|
| `redirectRoute` | `string` | ✅ | Rota de destino para navegação |

## Características do Botão

- **Tipo**: `button` (previne submit em formulários)
- **Tamanho**: `icon` (otimizado para ícones)
- **Ícone**: `PlusIcon` do Lucide React
- **Navegação**: Usa `useNavigate()` do React Router

## Customizações Comuns

### Diferentes Variantes

```tsx
// Versão outline
<Button 
  type="button" 
  onClick={() => navigate(redirectRoute)} 
  size="icon"
  variant="outline"
>
  <PlusIcon />
</Button>

// Versão secondary
<Button 
  type="button" 
  onClick={() => navigate(redirectRoute)} 
  size="icon"
  variant="secondary"
>
  <PlusIcon />
</Button>

// Versão ghost
<Button 
  type="button" 
  onClick={() => navigate(redirectRoute)} 
  size="icon"
  variant="ghost"
>
  <PlusIcon />
</Button>
```

### Diferentes Tamanhos

```tsx
// Pequeno
<Button size="sm" onClick={() => navigate(redirectRoute)}>
  <PlusIcon className="h-3 w-3" />
</Button>

// Padrão (atual)
<Button size="icon" onClick={() => navigate(redirectRoute)}>
  <PlusIcon />
</Button>

// Grande
<Button size="lg" onClick={() => navigate(redirectRoute)}>
  <PlusIcon className="h-5 w-5" />
</Button>
```

## Casos de Uso Comuns

- ✅ Cabeçalhos de páginas de listagem
- ✅ Barras de ferramentas
- ✅ Estados vazios
- ✅ Dashboards
- ✅ Modais de ações rápidas
- ✅ Floating Action Buttons
- ✅ Menus de navegação
- ✅ Formulários de busca

## Notas

- Componente extremamente simples e focado
- Requer React Router para navegação
- Usa o ícone PlusIcon do Lucide React
- Tamanho `icon` otimizado para uso como botão de ícone
- Tipo `button` previne comportamento de submit
- Facilmente extensível para necessidades específicas
- Ideal para ações de "criar novo item"