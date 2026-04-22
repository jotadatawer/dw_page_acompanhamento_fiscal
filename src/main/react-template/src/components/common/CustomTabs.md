# CustomTabs

Componente wrapper para o componente Tabs do shadcn/ui que simplifica a criação de abas com ícones e conteúdo customizável.

## Características

- ✅ Interface simplificada para criação de abas
- ✅ Suporte a ícones nas abas
- ✅ Conteúdo totalmente customizável
- ✅ Valor padrão configurável
- ✅ Classes CSS customizáveis

## Dependências

### Componentes UI necessários (shadcn/ui):

```bash
npx shadcn-ui@latest add tabs
```

## Interfaces

```typescript
export interface TabItem {
  title: string;           // Título da aba
  value: string;          // Valor único da aba
  content: ReactNode;     // Conteúdo da aba
  icon?: ReactNode;       // Ícone opcional da aba
}

export interface CustomTabsProps {
  tabs: TabItem[];        // Array de abas
  defaultValue?: string;  // Valor da aba padrão
  className?: string;     // Classes CSS adicionais
}
```

## Uso Básico

```tsx
import CustomTabs from '@/components/common/CustomTabs';
import { User, Settings, Bell } from 'lucide-react';

function ProfileTabs() {
  const tabs = [
    {
      title: 'Perfil',
      value: 'profile',
      icon: <User className="h-4 w-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Informações do Perfil</h3>
          <p>Gerencie suas informações pessoais aqui.</p>
          {/* Formulário de perfil */}
        </div>
      )
    },
    {
      title: 'Configurações',
      value: 'settings',
      icon: <Settings className="h-4 w-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Configurações</h3>
          <p>Ajuste suas preferências do sistema.</p>
          {/* Configurações */}
        </div>
      )
    },
    {
      title: 'Notificações',
      value: 'notifications',
      icon: <Bell className="h-4 w-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Notificações</h3>
          <p>Configure suas preferências de notificação.</p>
          {/* Configurações de notificação */}
        </div>
      )
    }
  ];

  return (
    <CustomTabs 
      tabs={tabs} 
      defaultValue="profile"
      className="w-full max-w-2xl"
    />
  );
}
```

## Exemplos Avançados

### Abas de Dashboard

```tsx
import { BarChart3, Users, DollarSign, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function DashboardTabs() {
  const tabs = [
    {
      title: 'Visão Geral',
      value: 'overview',
      icon: <BarChart3 className="h-4 w-4" />,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Receita Total</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">R$ 45.231,89</p>
            </CardContent>
          </Card>
          {/* Mais cards de estatísticas */}
        </div>
      )
    },
    {
      title: 'Usuários',
      value: 'users',
      icon: <Users className="h-4 w-4" />,
      content: (
        <div>
          <h3 className="text-lg font-semibold mb-4">Gestão de Usuários</h3>
          {/* Tabela ou lista de usuários */}
        </div>
      )
    },
    {
      title: 'Vendas',
      value: 'sales',
      icon: <DollarSign className="h-4 w-4" />,
      content: (
        <div>
          <h3 className="text-lg font-semibold mb-4">Relatório de Vendas</h3>
          {/* Gráficos e tabelas de vendas */}
        </div>
      )
    },
    {
      title: 'Analytics',
      value: 'analytics',
      icon: <TrendingUp className="h-4 w-4" />,
      content: (
        <div>
          <h3 className="text-lg font-semibold mb-4">Análise de Performance</h3>
          {/* Gráficos de analytics */}
        </div>
      )
    }
  ];

  return (
    <CustomTabs 
      tabs={tabs} 
      defaultValue="overview"
      className="space-y-6"
    />
  );
}
```

### Abas de Produto

```tsx
import { Info, Image, Star, MessageSquare } from 'lucide-react';

function ProductTabs({ product }) {
  const tabs = [
    {
      title: 'Descrição',
      value: 'description',
      icon: <Info className="h-4 w-4" />,
      content: (
        <div className="prose max-w-none">
          <h3>Sobre o Produto</h3>
          <p>{product.description}</p>
          <h4>Especificações</h4>
          <ul>
            {product.specifications.map((spec, index) => (
              <li key={index}>{spec}</li>
            ))}
          </ul>
        </div>
      )
    },
    {
      title: 'Galeria',
      value: 'gallery',
      icon: <Image className="h-4 w-4" />,
      content: (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {product.images.map((image, index) => (
            <img 
              key={index} 
              src={image} 
              alt={`Produto ${index + 1}`}
              className="rounded-lg object-cover aspect-square"
            />
          ))}
        </div>
      )
    },
    {
      title: 'Avaliações',
      value: 'reviews',
      icon: <Star className="h-4 w-4" />,
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1,2,3,4,5].map(star => (
                <Star key={star} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              4.8 de 5 ({product.reviewCount} avaliações)
            </span>
          </div>
          {/* Lista de avaliações */}
        </div>
      )
    },
    {
      title: 'Comentários',
      value: 'comments',
      icon: <MessageSquare className="h-4 w-4" />,
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Perguntas e Respostas</h3>
          {/* Lista de comentários */}
        </div>
      )
    }
  ];

  return (
    <CustomTabs 
      tabs={tabs} 
      defaultValue="description"
    />
  );
}
```

### Sem Ícones

```tsx
function SimpleTabs() {
  const tabs = [
    {
      title: 'Aba 1',
      value: 'tab1',
      content: <div>Conteúdo da primeira aba</div>
    },
    {
      title: 'Aba 2',
      value: 'tab2',
      content: <div>Conteúdo da segunda aba</div>
    },
    {
      title: 'Aba 3',
      value: 'tab3',
      content: <div>Conteúdo da terceira aba</div>
    }
  ];

  return <CustomTabs tabs={tabs} />;
}
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `tabs` | `TabItem[]` | - | Array de configurações das abas |
| `defaultValue` | `string` | Primeira aba | Valor da aba ativa por padrão |
| `className` | `string` | - | Classes CSS adicionais para o container |

## TabItem Properties

| Propriedade | Tipo | Obrigatório | Descrição |
|-------------|------|-------------|----------|
| `title` | `string` | ✅ | Texto exibido na aba |
| `value` | `string` | ✅ | Identificador único da aba |
| `content` | `ReactNode` | ✅ | Conteúdo exibido quando a aba está ativa |
| `icon` | `ReactNode` | ❌ | Ícone exibido ao lado do título |

## Comportamento

- **Valor Padrão**: Se não especificado, a primeira aba do array será selecionada
- **Ícones**: Aparecem à esquerda do título quando fornecidos
- **Conteúdo**: Cada aba pode conter qualquer JSX/React component
- **Responsivo**: Herda o comportamento responsivo do componente Tabs do shadcn/ui

## Notas

- O componente é um wrapper simples do Tabs do shadcn/ui
- Cada `value` deve ser único dentro do array de tabs
- O conteúdo das abas é renderizado condicionalmente
- Ícones devem ter tamanho consistente (recomendado: `h-4 w-4`)
- O componente não gerencia estado interno, usa o comportamento padrão do Tabs