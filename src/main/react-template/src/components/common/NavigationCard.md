# NavigationCard

Componente de card de navegação com ícone, título, descrição e botão de ação. Ideal para criar menus de navegação, dashboards e páginas de entrada.

## Características

- ✅ Design limpo e profissional
- ✅ Ícone customizável do Lucide React
- ✅ Integração com React Router
- ✅ Efeito hover suave
- ✅ Layout responsivo
- ✅ Botão de ação em largura total
- ✅ Tipagem TypeScript completa

## Dependências

```bash
npm install lucide-react react-router-dom
npm install @/components/ui/card
npm install @/components/ui/button
```

## Interface

```typescript
interface NavigationCardProps {
  title: string;        // Título do card
  description: string;  // Descrição/subtítulo
  icon: LucideIcon;    // Ícone do Lucide React
  buttonText: string;   // Texto do botão
  href: string;        // URL de destino
  className?: string;   // Classes CSS adicionais
}
```

## Uso Básico

```tsx
import { NavigationCard } from '@/components/common/NavigationCard';
import { Users, Settings, BarChart3 } from 'lucide-react';

function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <NavigationCard 
        title="Usuários"
        description="Gerenciar usuários do sistema"
        icon={Users}
        buttonText="Acessar Usuários"
        href="/users"
      />
      
      <NavigationCard 
        title="Configurações"
        description="Configurar parâmetros do sistema"
        icon={Settings}
        buttonText="Abrir Configurações"
        href="/settings"
      />
      
      <NavigationCard 
        title="Relatórios"
        description="Visualizar relatórios e estatísticas"
        icon={BarChart3}
        buttonText="Ver Relatórios"
        href="/reports"
      />
    </div>
  );
}
```

## Exemplos de Uso

### Menu Principal de Administração

```tsx
import { 
  Users, 
  Package, 
  ShoppingCart, 
  Settings, 
  BarChart3, 
  FileText 
} from 'lucide-react';

function AdminDashboard() {
  const menuItems = [
    {
      title: "Gestão de Usuários",
      description: "Cadastrar, editar e gerenciar usuários do sistema",
      icon: Users,
      buttonText: "Gerenciar Usuários",
      href: "/admin/users"
    },
    {
      title: "Catálogo de Produtos",
      description: "Adicionar e organizar produtos do e-commerce",
      icon: Package,
      buttonText: "Ver Produtos",
      href: "/admin/products"
    },
    {
      title: "Pedidos",
      description: "Acompanhar e processar pedidos dos clientes",
      icon: ShoppingCart,
      buttonText: "Ver Pedidos",
      href: "/admin/orders"
    },
    {
      title: "Relatórios",
      description: "Análises de vendas, usuários e performance",
      icon: BarChart3,
      buttonText: "Acessar Relatórios",
      href: "/admin/reports"
    },
    {
      title: "Configurações",
      description: "Configurar parâmetros e preferências do sistema",
      icon: Settings,
      buttonText: "Configurar",
      href: "/admin/settings"
    },
    {
      title: "Documentação",
      description: "Guias e manuais do sistema",
      icon: FileText,
      buttonText: "Ler Docs",
      href: "/admin/docs"
    }
  ];

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Painel Administrativo</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <NavigationCard 
            key={index}
            title={item.title}
            description={item.description}
            icon={item.icon}
            buttonText={item.buttonText}
            href={item.href}
          />
        ))}
      </div>
    </div>
  );
}
```

### Portal do Cliente

```tsx
import { 
  User, 
  CreditCard, 
  Package, 
  MessageSquare, 
  Heart, 
  History 
} from 'lucide-react';

function CustomerPortal() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Minha Conta</h1>
        <p className="text-muted-foreground mt-2">
          Gerencie suas informações e pedidos
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <NavigationCard 
          title="Perfil"
          description="Editar informações pessoais e preferências"
          icon={User}
          buttonText="Editar Perfil"
          href="/profile"
        />
        
        <NavigationCard 
          title="Métodos de Pagamento"
          description="Gerenciar cartões e formas de pagamento"
          icon={CreditCard}
          buttonText="Ver Cartões"
          href="/payment-methods"
        />
        
        <NavigationCard 
          title="Meus Pedidos"
          description="Acompanhar status e histórico de pedidos"
          icon={Package}
          buttonText="Ver Pedidos"
          href="/orders"
        />
        
        <NavigationCard 
          title="Suporte"
          description="Entrar em contato com nossa equipe"
          icon={MessageSquare}
          buttonText="Falar com Suporte"
          href="/support"
        />
        
        <NavigationCard 
          title="Lista de Desejos"
          description="Produtos salvos para comprar depois"
          icon={Heart}
          buttonText="Ver Lista"
          href="/wishlist"
        />
        
        <NavigationCard 
          title="Histórico"
          description="Atividades e transações anteriores"
          icon={History}
          buttonText="Ver Histórico"
          href="/history"
        />
      </div>
    </div>
  );
}
```

### Menu de Ferramentas

```tsx
import { 
  Calculator, 
  Calendar, 
  FileSpreadsheet, 
  Camera, 
  Download, 
  Upload 
} from 'lucide-react';

function ToolsMenu() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">Ferramentas</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <NavigationCard 
          title="Calculadora"
          description="Calculadora financeira avançada"
          icon={Calculator}
          buttonText="Abrir"
          href="/tools/calculator"
          className="hover:border-blue-300"
        />
        
        <NavigationCard 
          title="Agenda"
          description="Gerenciar compromissos e eventos"
          icon={Calendar}
          buttonText="Ver Agenda"
          href="/tools/calendar"
          className="hover:border-green-300"
        />
        
        <NavigationCard 
          title="Planilhas"
          description="Criar e editar planilhas online"
          icon={FileSpreadsheet}
          buttonText="Nova Planilha"
          href="/tools/spreadsheet"
          className="hover:border-emerald-300"
        />
        
        <NavigationCard 
          title="Scanner"
          description="Digitalizar documentos com a câmera"
          icon={Camera}
          buttonText="Escanear"
          href="/tools/scanner"
          className="hover:border-purple-300"
        />
        
        <NavigationCard 
          title="Downloads"
          description="Gerenciar arquivos baixados"
          icon={Download}
          buttonText="Ver Downloads"
          href="/tools/downloads"
          className="hover:border-orange-300"
        />
        
        <NavigationCard 
          title="Upload"
          description="Enviar arquivos para a nuvem"
          icon={Upload}
          buttonText="Enviar Arquivos"
          href="/tools/upload"
          className="hover:border-red-300"
        />
      </div>
    </div>
  );
}
```

### Cards com Estados Condicionais

```tsx
function ConditionalNavigationCards({ userRole, permissions }) {
  const adminCards = [
    {
      title: "Painel Admin",
      description: "Acesso completo ao sistema",
      icon: Shield,
      buttonText: "Acessar Painel",
      href: "/admin"
    }
  ];

  const userCards = [
    {
      title: "Meu Dashboard",
      description: "Visão geral das suas atividades",
      icon: Home,
      buttonText: "Ver Dashboard",
      href: "/dashboard"
    }
  ];

  const commonCards = [
    {
      title: "Perfil",
      description: "Gerenciar informações pessoais",
      icon: User,
      buttonText: "Editar Perfil",
      href: "/profile"
    },
    {
      title: "Configurações",
      description: "Preferências e configurações",
      icon: Settings,
      buttonText: "Configurar",
      href: "/settings"
    }
  ];

  const availableCards = [
    ...commonCards,
    ...(userRole === 'admin' ? adminCards : userCards)
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {availableCards.map((card, index) => (
        <NavigationCard 
          key={index}
          title={card.title}
          description={card.description}
          icon={card.icon}
          buttonText={card.buttonText}
          href={card.href}
        />
      ))}
    </div>
  );
}
```

### Cards com Badges e Informações Extras

```tsx
import { Badge } from '@/components/ui/badge';

function EnhancedNavigationCard({ 
  title, 
  description, 
  icon: Icon, 
  buttonText, 
  href, 
  badge,
  isNew = false,
  className = '' 
}) {
  return (
    <Card className={`hover:shadow-lg transition-shadow relative ${className}`}>
      {isNew && (
        <Badge className="absolute -top-2 -right-2 bg-red-500">
          Novo
        </Badge>
      )}
      
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5" />
            {title}
          </div>
          {badge && (
            <Badge variant="outline">{badge}</Badge>
          )}
        </CardTitle>
        <CardDescription>
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <Link to={href}>
          <Button className="w-full">
            {buttonText}
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

// Uso
function DashboardWithBadges() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <EnhancedNavigationCard 
        title="Mensagens"
        description="Suas mensagens e notificações"
        icon={MessageSquare}
        buttonText="Ver Mensagens"
        href="/messages"
        badge="3"
        isNew
      />
      
      <EnhancedNavigationCard 
        title="Tarefas"
        description="Gerenciar suas tarefas pendentes"
        icon={CheckSquare}
        buttonText="Ver Tarefas"
        href="/tasks"
        badge="12"
      />
    </div>
  );
}
```

## Props

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|----------|
| `title` | `string` | ✅ | Título principal do card |
| `description` | `string` | ✅ | Descrição/subtítulo do card |
| `icon` | `LucideIcon` | ✅ | Ícone do Lucide React |
| `buttonText` | `string` | ✅ | Texto exibido no botão |
| `href` | `string` | ✅ | URL de destino da navegação |
| `className` | `string` | ❌ | Classes CSS adicionais |

## Estilização

### Classes CSS Aplicadas

- **Card**: `hover:shadow-lg transition-shadow`
- **Título**: `flex items-center gap-2`
- **Ícone**: `h-5 w-5`
- **Botão**: `w-full` (largura total)

### Customização de Hover

```tsx
// Diferentes efeitos de hover
<NavigationCard 
  className="hover:border-blue-300 hover:bg-blue-50"
  // ... outras props
/>

<NavigationCard 
  className="hover:scale-105 transition-transform"
  // ... outras props
/>

<NavigationCard 
  className="hover:shadow-xl hover:-translate-y-1 transition-all"
  // ... outras props
/>
```

## Layout Responsivo

```tsx
// Grid responsivo recomendado
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {/* NavigationCards */}
</div>

// Para cards maiores
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
  {/* NavigationCards */}
</div>

// Layout em linha única
<div className="flex flex-wrap gap-4">
  {/* NavigationCards */}
</div>
```

## Casos de Uso Comuns

- ✅ Dashboards administrativos
- ✅ Portais de cliente
- ✅ Menus de navegação principal
- ✅ Páginas de entrada/landing
- ✅ Centros de ferramentas
- ✅ Menus de configuração
- ✅ Portais de autoatendimento
- ✅ Interfaces de aplicativos

## Notas

- Requer React Router para navegação
- Usa componentes do shadcn/ui
- Ícones do Lucide React incluídos
- Efeito hover suave por padrão
- Botão ocupa largura total do card
- Design responsivo e acessível
- Fácil customização via className