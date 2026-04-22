# NotFound

Componente de página de erro 404 completo e customizável, com múltiplas opções de navegação, links sugeridos e design responsivo.

## Características

- ✅ Design responsivo e centralizado
- ✅ Ícone e cores customizáveis
- ✅ Múltiplas opções de navegação (Voltar, Home, Buscar)
- ✅ Links sugeridos com ícones e descrições
- ✅ Mensagens personalizáveis
- ✅ Badge de status de erro
- ✅ Timestamp automático
- ✅ Integração com React Router
- ✅ Layout em cards com shadcn/ui
- ✅ Suporte a temas (dark/light)

## Dependências

```bash
npm install lucide-react react-router-dom
npm install @/components/ui/button @/components/ui/card @/components/ui/badge
```

## Interfaces

```typescript
interface SuggestedLink {
  name: string;        // Nome do link
  path: string;        // Rota de destino
  description: string; // Descrição do link
  icon?: LucideIcon;   // Ícone opcional
}

interface NotFoundProps {
  title?: string;                    // Título principal
  description?: string;              // Descrição do erro
  icon?: LucideIcon;                // Ícone principal
  iconColor?: string;               // Cor do ícone (classe CSS)
  showBackButton?: boolean;         // Mostrar botão "Voltar"
  showHomeButton?: boolean;         // Mostrar botão "Página Inicial"
  showSearchButton?: boolean;       // Mostrar botão "Buscar"
  suggestedLinks?: SuggestedLink[]; // Links sugeridos
  customMessage?: string;           // Mensagem personalizada
  customSubMessage?: string;        // Sub-mensagem personalizada
  onSearch?: () => void;           // Callback para busca
  className?: string;              // Classes CSS adicionais
}
```

## Uso Básico

```tsx
import { NotFound } from '@/components/common/NotFound';

function App() {
  return (
    <Routes>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
```

## Exemplos de Uso

### Página 404 Simples

```tsx
function Simple404() {
  return (
    <NotFound 
      title="Oops! Página não encontrada"
      description="A página que você procura não existe."
    />
  );
}
```

### Com Links Sugeridos

```tsx
import { Home, Users, Package, Settings } from 'lucide-react';

function NotFoundWithSuggestions() {
  const suggestedLinks = [
    {
      name: "Dashboard",
      path: "/dashboard",
      description: "Voltar para o painel principal",
      icon: Home
    },
    {
      name: "Usuários",
      path: "/users",
      description: "Gerenciar usuários do sistema",
      icon: Users
    },
    {
      name: "Produtos",
      path: "/products",
      description: "Catálogo de produtos",
      icon: Package
    },
    {
      name: "Configurações",
      path: "/settings",
      description: "Configurações do sistema",
      icon: Settings
    }
  ];

  return (
    <NotFound 
      title="Página Não Encontrada"
      description="A página solicitada não pôde ser localizada."
      suggestedLinks={suggestedLinks}
    />
  );
}
```

### Com Busca Personalizada

```tsx
function NotFoundWithSearch() {
  const handleSearch = () => {
    // Abrir modal de busca ou redirecionar
    window.location.href = '/search';
  };

  return (
    <NotFound 
      title="Conteúdo Não Encontrado"
      description="O conteúdo que você procura pode ter sido movido ou removido."
      showSearchButton={true}
      onSearch={handleSearch}
      customMessage="Que tal tentar uma busca?"
      customSubMessage="Use nossa ferramenta de busca para encontrar o que precisa."
    />
  );
}
```

### Ícone e Cores Personalizadas

```tsx
import { AlertTriangle, Zap, Ghost } from 'lucide-react';

function CustomNotFound() {
  return (
    <div className="space-y-8">
      {/* Erro de servidor */}
      <NotFound 
        title="Erro Interno"
        description="Algo deu errado em nossos servidores."
        icon={AlertTriangle}
        iconColor="text-red-600"
        customMessage="Nossos engenheiros foram notificados."
        customSubMessage="Tente novamente em alguns minutos."
      />
      
      {/* Manutenção */}
      <NotFound 
        title="Em Manutenção"
        description="Esta seção está temporariamente indisponível."
        icon={Zap}
        iconColor="text-yellow-600"
        showBackButton={false}
        customMessage="Voltaremos em breve!"
        customSubMessage="Estamos trabalhando para melhorar sua experiência."
      />
      
      {/* Página fantasma */}
      <NotFound 
        title="Página Fantasma"
        description="Esta página desapareceu misteriosamente."
        icon={Ghost}
        iconColor="text-purple-600"
        customMessage="Boo! 👻"
        customSubMessage="Parece que você encontrou uma página que não deveria existir."
      />
    </div>
  );
}
```

### Integração com Error Boundary

```tsx
import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <NotFound 
          title="Algo deu errado"
          description="Ocorreu um erro inesperado na aplicação."
          icon={AlertTriangle}
          iconColor="text-red-600"
          showBackButton={true}
          showHomeButton={true}
          customMessage="Não se preocupe, isso não é culpa sua."
          customSubMessage="Nosso time foi notificado e está trabalhando na correção."
          suggestedLinks={[
            {
              name: "Recarregar Página",
              path: window.location.pathname,
              description: "Tentar carregar a página novamente",
              icon: RefreshCw
            },
            {
              name: "Reportar Problema",
              path: "/support",
              description: "Nos ajude a melhorar reportando este erro",
              icon: MessageCircle
            }
          ]}
        />
      );
    }

    return this.props.children;
  }
}

// Uso
function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}
```

### Diferentes Contextos de Erro

```tsx
function ErrorPages() {
  return (
    <Routes>
      {/* 404 - Página não encontrada */}
      <Route path="/404" element={
        <NotFound 
          title="Página Não Encontrada"
          description="A página solicitada não existe."
        />
      } />
      
      {/* 403 - Acesso negado */}
      <Route path="/403" element={
        <NotFound 
          title="Acesso Negado"
          description="Você não tem permissão para acessar esta página."
          icon={Shield}
          iconColor="text-orange-600"
          showBackButton={true}
          showHomeButton={true}
          customMessage="Ops! Área restrita."
          customSubMessage="Entre em contato com o administrador se precisar de acesso."
          suggestedLinks={[
            {
              name: "Fazer Login",
              path: "/login",
              description: "Entrar com uma conta autorizada",
              icon: LogIn
            },
            {
              name: "Solicitar Acesso",
              path: "/request-access",
              description: "Solicitar permissão de acesso",
              icon: Mail
            }
          ]}
        />
      } />
      
      {/* 500 - Erro interno */}
      <Route path="/500" element={
        <NotFound 
          title="Erro Interno do Servidor"
          description="Ocorreu um problema em nossos servidores."
          icon={Server}
          iconColor="text-red-600"
          showBackButton={false}
          showHomeButton={true}
          customMessage="Nossos engenheiros foram notificados."
          customSubMessage="Tente novamente em alguns minutos."
        />
      } />
      
      {/* Catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
```

### Com Animações e Transições

```tsx
import { motion } from 'framer-motion';

function AnimatedNotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <NotFound 
        title="Página Não Encontrada"
        description="A página que você procura não existe."
        suggestedLinks={[
          {
            name: "Voltar ao Início",
            path: "/",
            description: "Retornar à página principal",
            icon: Home
          }
        ]}
      />
    </motion.div>
  );
}
```

### Versão Minimalista

```tsx
function MinimalNotFound() {
  return (
    <NotFound 
      title="404"
      description="Página não encontrada"
      showBackButton={false}
      showSearchButton={false}
      customMessage=""
      customSubMessage=""
      className="bg-white dark:bg-gray-900"
    />
  );
}
```

### Com Métricas e Analytics

```tsx
import { useEffect } from 'react';

function TrackedNotFound() {
  useEffect(() => {
    // Registrar erro 404 no analytics
    if (typeof gtag !== 'undefined') {
      gtag('event', 'page_not_found', {
        page_path: window.location.pathname,
        page_title: document.title
      });
    }
    
    // Registrar no sistema de logs
    console.warn('404 Error:', {
      path: window.location.pathname,
      referrer: document.referrer,
      userAgent: navigator.userAgent,
      timestamp: new Date().toISOString()
    });
  }, []);

  return (
    <NotFound 
      title="Página Não Encontrada"
      description="A página solicitada não foi encontrada."
      suggestedLinks={[
        {
          name: "Páginas Populares",
          path: "/popular",
          description: "Veja as páginas mais acessadas",
          icon: TrendingUp
        },
        {
          name: "Mapa do Site",
          path: "/sitemap",
          description: "Navegue por todas as páginas disponíveis",
          icon: Map
        }
      ]}
    />
  );
}
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `title` | `string` | `"Página Não Encontrada"` | Título principal da página |
| `description` | `string` | `"A página que você está procurando..."` | Descrição do erro |
| `icon` | `LucideIcon` | `FileQuestion` | Ícone principal |
| `iconColor` | `string` | `"text-blue-600"` | Classe CSS para cor do ícone |
| `showBackButton` | `boolean` | `true` | Mostrar botão "Voltar" |
| `showHomeButton` | `boolean` | `true` | Mostrar botão "Página Inicial" |
| `showSearchButton` | `boolean` | `false` | Mostrar botão "Buscar" |
| `suggestedLinks` | `SuggestedLink[]` | `[]` | Array de links sugeridos |
| `customMessage` | `string` | `"Não se preocupe! Isso acontece às vezes."` | Mensagem personalizada |
| `customSubMessage` | `string` | `"Verifique se o endereço está correto..."` | Sub-mensagem personalizada |
| `onSearch` | `() => void` | `undefined` | Callback executado ao clicar em "Buscar" |
| `className` | `string` | `""` | Classes CSS adicionais |

## Propriedades de SuggestedLink

| Propriedade | Tipo | Obrigatório | Descrição |
|-------------|------|-------------|----------|
| `name` | `string` | ✅ | Nome do link |
| `path` | `string` | ✅ | Rota de destino |
| `description` | `string` | ✅ | Descrição do link |
| `icon` | `LucideIcon` | ❌ | Ícone do link (padrão: MapPin) |

## Funcionalidades

### Navegação
- **Voltar**: Usa `navigate(-1)` para voltar na história
- **Home**: Navega para a rota raiz `/`
- **Buscar**: Executa callback personalizado
- **Links Sugeridos**: Navegação direta para rotas específicas

### Layout
- **Responsivo**: Adapta-se a diferentes tamanhos de tela
- **Centralizado**: Layout centralizado na tela
- **Cards**: Organização em cards com shadcn/ui
- **Grid**: Links sugeridos em grid responsivo

### Personalização
- **Ícones**: Qualquer ícone do Lucide React
- **Cores**: Classes CSS customizáveis
- **Mensagens**: Textos completamente personalizáveis
- **Botões**: Controle de visibilidade individual

## Casos de Uso Comuns

- ✅ Páginas 404 (Not Found)
- ✅ Páginas 403 (Forbidden)
- ✅ Páginas 500 (Internal Server Error)
- ✅ Páginas em manutenção
- ✅ Conteúdo indisponível
- ✅ Error boundaries
- ✅ Rotas protegidas
- ✅ Estados de erro em SPAs

## Notas

- Componente totalmente responsivo e acessível
- Integração nativa com React Router
- Suporte completo a temas dark/light
- Timestamp automático com localização pt-BR
- Badge de status "Erro 404 - Not Found"
- Links sugeridos opcionais com ícones e descrições
- Mensagens e botões completamente customizáveis
- Layout otimizado para diferentes contextos de erro