# InternalServerError

Componente completo para exibir páginas de erro 500 (Internal Server Error) com design profissional, detalhes técnicos opcionais e ações de recuperação.

## Características

- ✅ Design responsivo e profissional
- ✅ Detalhes técnicos do erro (opcionais)
- ✅ Múltiplas ações de recuperação
- ✅ Navegação integrada com React Router
- ✅ Ícones e cores customizáveis
- ✅ Mensagens personalizáveis
- ✅ Formatação automática de timestamps
- ✅ Layout em cards organizados

## Dependências

```bash
npm install lucide-react react-router-dom
npm install @/components/ui/button
npm install @/components/ui/card
npm install @/components/ui/badge
```

## Interfaces

```typescript
interface ErrorDetails {
  code: string;        // Código do erro
  message: string;     // Mensagem técnica do erro
  timestamp: string;   // Timestamp do erro
  requestId?: string;  // ID da requisição (opcional)
}

interface InternalServerErrorProps {
  title?: string;              // Título principal
  description?: string;        // Descrição do erro
  icon?: LucideIcon;          // Ícone personalizado
  iconColor?: string;         // Cor do ícone
  errorDetails?: ErrorDetails; // Detalhes técnicos
  showBackButton?: boolean;    // Mostrar botão voltar
  showHomeButton?: boolean;    // Mostrar botão home
  showRefreshButton?: boolean; // Mostrar botão refresh
  customMessage?: string;      // Mensagem personalizada
  customSubMessage?: string;   // Sub-mensagem personalizada
  onRefresh?: () => void;     // Callback personalizado de refresh
  className?: string;         // Classes CSS adicionais
}
```

## Uso Básico

```tsx
import { InternalServerError } from '@/components/common/InternalServerError';

function App() {
  return (
    <div>
      {/* Erro simples */}
      <InternalServerError />
    </div>
  );
}
```

## Exemplos de Uso

### Erro Básico com Navegação

```tsx
import { InternalServerError } from '@/components/common/InternalServerError';

function ErrorPage() {
  return (
    <InternalServerError 
      title="Oops! Algo deu errado"
      description="Encontramos um problema inesperado. Nossa equipe já foi notificada."
    />
  );
}
```

### Erro com Detalhes Técnicos

```tsx
function DetailedErrorPage() {
  const errorDetails = {
    code: "ERR_DATABASE_CONNECTION",
    message: "Connection timeout after 30 seconds",
    timestamp: new Date().toISOString(),
    requestId: "req_1234567890abcdef"
  };

  return (
    <InternalServerError 
      title="Erro de Conexão com Banco de Dados"
      description="Não foi possível conectar ao banco de dados."
      errorDetails={errorDetails}
    />
  );
}
```

### Erro com Ação Personalizada de Refresh

```tsx
import { useState } from 'react';

function CustomRefreshError() {
  const [retryCount, setRetryCount] = useState(0);

  const handleCustomRefresh = async () => {
    setRetryCount(prev => prev + 1);
    
    try {
      // Lógica personalizada de retry
      await retryOperation();
      // Redirecionar em caso de sucesso
      window.location.href = '/dashboard';
    } catch (error) {
      console.error('Retry failed:', error);
    }
  };

  return (
    <InternalServerError 
      title="Falha na Operação"
      description="A operação falhou. Você pode tentar novamente."
      customMessage={`Tentativas realizadas: ${retryCount}`}
      onRefresh={handleCustomRefresh}
    />
  );
}
```

### Erro com Ícone e Cores Personalizadas

```tsx
import { Database, Wifi, Server } from 'lucide-react';

function CustomIconErrors() {
  return (
    <div className="space-y-8">
      {/* Erro de banco de dados */}
      <InternalServerError 
        icon={Database}
        iconColor="text-blue-600"
        title="Erro de Banco de Dados"
        description="Problema na conexão com o banco de dados."
      />
      
      {/* Erro de rede */}
      <InternalServerError 
        icon={Wifi}
        iconColor="text-orange-600"
        title="Erro de Conectividade"
        description="Problema na conexão de rede."
      />
      
      {/* Erro de servidor */}
      <InternalServerError 
        icon={Server}
        iconColor="text-purple-600"
        title="Servidor Indisponível"
        description="O servidor está temporariamente indisponível."
      />
    </div>
  );
}
```

### Erro Minimalista (Apenas Refresh)

```tsx
function MinimalError() {
  return (
    <InternalServerError 
      showBackButton={false}
      showHomeButton={false}
      title="Serviço Temporariamente Indisponível"
      description="Estamos realizando manutenção. Tente novamente em alguns minutos."
      customMessage="Manutenção programada em andamento"
      customSubMessage="Tempo estimado: 15 minutos"
    />
  );
}
```

### Integração com Error Boundary

```tsx
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
  }

  render() {
    if (this.state.hasError) {
      const errorDetails = {
        code: "REACT_ERROR_BOUNDARY",
        message: this.state.error?.message || "Unknown error",
        timestamp: new Date().toISOString(),
        requestId: `err_${Date.now()}`
      };

      return (
        <InternalServerError 
          title="Erro na Aplicação"
          description="Ocorreu um erro inesperado na aplicação."
          errorDetails={errorDetails}
          onRefresh={() => window.location.reload()}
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
      <YourAppComponents />
    </ErrorBoundary>
  );
}
```

### Erro com Retry Automático

```tsx
import { useEffect, useState } from 'react';

function AutoRetryError() {
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);
  const maxRetries = 3;

  useEffect(() => {
    if (retryCount > 0 && retryCount <= maxRetries) {
      const timer = setTimeout(() => {
        setIsRetrying(true);
        // Simular retry
        setTimeout(() => {
          setIsRetrying(false);
          // Se ainda falhar, incrementar contador
          if (Math.random() > 0.7) { // 30% chance de sucesso
            window.location.reload();
          } else {
            setRetryCount(prev => prev + 1);
          }
        }, 2000);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [retryCount]);

  const handleManualRetry = () => {
    setRetryCount(prev => prev + 1);
  };

  return (
    <InternalServerError 
      title={isRetrying ? "Tentando Reconectar..." : "Erro de Conexão"}
      description={isRetrying ? "Aguarde enquanto tentamos reconectar." : "Falha na conexão com o servidor."}
      customMessage={
        retryCount > 0 
          ? `Tentativa ${retryCount}/${maxRetries} ${isRetrying ? 'em andamento...' : 'falhou'}` 
          : "Clique em 'Tentar Novamente' para reconectar"
      }
      customSubMessage={
        retryCount >= maxRetries 
          ? "Máximo de tentativas atingido. Entre em contato com o suporte."
          : "Tentativa automática em 5 segundos..."
      }
      showRefreshButton={!isRetrying && retryCount < maxRetries}
      onRefresh={handleManualRetry}
    />
  );
}
```

### Erro com Informações do Sistema

```tsx
function SystemInfoError() {
  const errorDetails = {
    code: "SYS_OVERLOAD",
    message: "System resources exceeded threshold",
    timestamp: new Date().toISOString(),
    requestId: `req_${Date.now()}`
  };

  return (
    <InternalServerError 
      title="Sistema Sobrecarregado"
      description="O sistema está enfrentando alta demanda no momento."
      errorDetails={errorDetails}
      customMessage="Tente novamente em alguns minutos quando a demanda diminuir."
      customSubMessage={`Usuários online: ~${Math.floor(Math.random() * 1000) + 500} | Servidor: ${window.location.hostname}`}
    />
  );
}
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `title` | `string` | `"Erro Interno do Servidor"` | Título principal da página |
| `description` | `string` | Descrição padrão | Descrição do erro |
| `icon` | `LucideIcon` | `AlertTriangle` | Ícone exibido |
| `iconColor` | `string` | `"text-red-600"` | Cor do ícone |
| `errorDetails` | `ErrorDetails` | - | Detalhes técnicos do erro |
| `showBackButton` | `boolean` | `true` | Exibir botão "Voltar" |
| `showHomeButton` | `boolean` | `true` | Exibir botão "Página Inicial" |
| `showRefreshButton` | `boolean` | `true` | Exibir botão "Tentar Novamente" |
| `customMessage` | `string` | Mensagem padrão | Mensagem personalizada |
| `customSubMessage` | `string` | Sub-mensagem padrão | Sub-mensagem personalizada |
| `onRefresh` | `() => void` | - | Callback personalizado para refresh |
| `className` | `string` | `""` | Classes CSS adicionais |

## ErrorDetails

| Propriedade | Tipo | Obrigatório | Descrição |
|-------------|------|-------------|----------|
| `code` | `string` | ✅ | Código identificador do erro |
| `message` | `string` | ✅ | Mensagem técnica do erro |
| `timestamp` | `string` | ✅ | Timestamp do erro (ISO string) |
| `requestId` | `string` | ❌ | ID único da requisição |

## Funcionalidades

### Navegação
- **Voltar**: Usa `navigate(-1)` do React Router
- **Página Inicial**: Navega para `"/"`
- **Refresh**: Executa callback personalizado ou `window.location.reload()`

### Formatação
- **Timestamps**: Formatados automaticamente para `pt-BR`
- **Request IDs**: Exibidos em formato de código
- **Códigos de Erro**: Exibidos como badges

### Layout
- **Responsivo**: Adapta-se a diferentes tamanhos de tela
- **Cards Organizados**: Informações separadas em cards distintos
- **Centralizado**: Layout centralizado na tela

## Casos de Uso Comuns

- ✅ Páginas de erro 500
- ✅ Falhas de API
- ✅ Erros de conexão
- ✅ Timeouts de servidor
- ✅ Manutenção programada
- ✅ Sobrecarga do sistema
- ✅ Error boundaries
- ✅ Falhas de autenticação

## Notas

- Requer React Router para navegação
- Design consistente com shadcn/ui
- Suporte completo a acessibilidade
- Detalhes técnicos são opcionais
- Todas as ações são configuráveis
- Timestamps formatados automaticamente
- Integração fácil com sistemas de monitoramento