# Loading

Componente versátil de carregamento com múltiplas variações, tamanhos e tipos. Oferece componentes pré-configurados para diferentes contextos de uso.

## Características

- ✅ Múltiplos tamanhos (sm, md, lg, xl)
- ✅ Diferentes variantes (spinner, dots, pulse, bounce)
- ✅ Tipos variados (page, inline, overlay, card)
- ✅ Mensagens customizáveis
- ✅ Ícones personalizados (Lucide React)
- ✅ Componentes pré-configurados
- ✅ Suporte a Card wrapper

## Dependências

```bash
npm install lucide-react
npm install @/components/ui/card
npm install @/lib/utils
```

## Interfaces

```typescript
type LoadingSize = 'sm' | 'md' | 'lg' | 'xl';
type LoadingVariant = 'spinner' | 'dots' | 'pulse' | 'bounce';
type LoadingType = 'page' | 'inline' | 'overlay' | 'card';

interface LoadingProps {
  size?: LoadingSize;
  variant?: LoadingVariant;
  type?: LoadingType;
  message?: string;
  subMessage?: string;
  icon?: LucideIcon;
  showCard?: boolean;
  className?: string;
  iconClassName?: string;
  messageClassName?: string;
}
```

## Uso Básico

```tsx
import { Loading } from '@/components/common/Loading';

function BasicExample() {
  return (
    <div className="space-y-4">
      {/* Loading simples */}
      <Loading />
      
      {/* Com mensagem */}
      <Loading message="Carregando dados..." />
      
      {/* Tamanho grande */}
      <Loading size="lg" message="Processando..." />
      
      {/* Variante dots */}
      <Loading variant="dots" message="Aguarde..." />
    </div>
  );
}
```

## Componentes Pré-configurados

### PageLoading

```tsx
import { PageLoading } from '@/components/common/Loading';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <PageLoading message="Carregando aplicação..." />;
  }

  return (
    <div>
      {/* Conteúdo da página */}
    </div>
  );
}
```

### InlineLoading

```tsx
import { InlineLoading } from '@/components/common/Loading';

function DataTable() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await api.get('/data');
      setData(response.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={fetchData}>Carregar Dados</button>
      
      {loading ? (
        <InlineLoading message="Carregando dados..." />
      ) : (
        <table>
          {/* Renderizar dados */}
        </table>
      )}
    </div>
  );
}
```

### OverlayLoading

```tsx
import { OverlayLoading } from '@/components/common/Loading';

function FormWithOverlay() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      await api.post('/submit', data);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative">
      <form onSubmit={handleSubmit}>
        {/* Campos do formulário */}
      </form>
      
      {submitting && <OverlayLoading message="Enviando dados..." />}
    </div>
  );
}
```

### CardLoading

```tsx
import { CardLoading } from '@/components/common/Loading';

function Dashboard() {
  const [loadingStats, setLoadingStats] = useState(true);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {loadingStats ? (
        <>
          <CardLoading />
          <CardLoading />
          <CardLoading />
        </>
      ) : (
        <>
          {/* Cards com dados */}
        </>
      )}
    </div>
  );
}
```

## Exemplos Avançados

### Loading com Diferentes Tipos

```tsx
function LoadingShowcase() {
  return (
    <div className="grid grid-cols-2 gap-8">
      <div className="space-y-4">
        <h3>Spinner</h3>
        <Loading variant="spinner" message="Carregando..." />
        
        <h3>Dots</h3>
        <Loading variant="dots" message="Processando..." />
        
        <h3>Pulse</h3>
        <Loading variant="pulse" message="Sincronizando..." />
        
        <h3>Bounce</h3>
        <Loading variant="bounce" message="Preparando..." />
      </div>
      
      <div className="space-y-4">
        <h3>Tamanhos</h3>
        <Loading size="sm" message="Small" />
        <Loading size="md" message="Medium" />
        <Loading size="lg" message="Large" />
        <Loading size="xl" message="Extra Large" />
      </div>
    </div>
  );
}
```

### Loading com Ícones Personalizados

```tsx
import { Download, Upload, RotateCcw } from 'lucide-react';

function CustomIconLoading() {
  return (
    <div className="space-y-4">
      <Loading 
        icon={Download}
        message="Baixando arquivo..."
        subMessage="Isso pode levar alguns minutos"
      />
      
      <Loading 
        icon={Upload}
        message="Enviando dados..."
        variant="pulse"
      />
      
      <Loading 
        icon={RotateCcw}
        message="Sincronizando..."
        variant="bounce"
      />
    </div>
  );
}
```

### Loading em Cards

```tsx
function LoadingCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Loading 
        showCard
        message="Carregando estatísticas"
        subMessage="Coletando dados do servidor"
        size="lg"
      />
      
      <Loading 
        showCard
        variant="dots"
        message="Processando relatório"
        type="card"
      />
    </div>
  );
}
```

### Loading Condicional com Estados

```tsx
function DataComponent() {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [data, setData] = useState(null);

  const fetchData = async () => {
    setState('loading');
    try {
      const response = await api.get('/data');
      setData(response.data);
      setState('success');
    } catch (error) {
      setState('error');
    }
  };

  const renderContent = () => {
    switch (state) {
      case 'loading':
        return (
          <Loading 
            size="lg"
            message="Carregando dados..."
            subMessage="Por favor, aguarde"
            showCard
          />
        );
      case 'success':
        return <div>{/* Renderizar dados */}</div>;
      case 'error':
        return <div>Erro ao carregar dados</div>;
      default:
        return (
          <button onClick={fetchData}>
            Carregar Dados
          </button>
        );
    }
  };

  return (
    <div className="p-4">
      {renderContent()}
    </div>
  );
}
```

### Loading com Progresso

```tsx
function ProgressLoading() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);

  const startProcess = () => {
    setLoading(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setLoading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  return (
    <div className="space-y-4">
      <button onClick={startProcess} disabled={loading}>
        Iniciar Processo
      </button>
      
      {loading && (
        <div className="space-y-2">
          <Loading 
            message={`Processando... ${progress}%`}
            subMessage="Não feche esta janela"
          />
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
```

## Props

### Loading Principal

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `size` | `LoadingSize` | `'md'` | Tamanho do loading |
| `variant` | `LoadingVariant` | `'spinner'` | Tipo de animação |
| `type` | `LoadingType` | `'inline'` | Tipo de posicionamento |
| `message` | `string` | `'Carregando...'` | Mensagem principal |
| `subMessage` | `string` | - | Mensagem secundária |
| `icon` | `LucideIcon` | `Loader2` | Ícone personalizado |
| `showCard` | `boolean` | `false` | Exibir dentro de um Card |
| `className` | `string` | - | Classes CSS adicionais |
| `iconClassName` | `string` | - | Classes CSS para o ícone |
| `messageClassName` | `string` | - | Classes CSS para a mensagem |

### Componentes Pré-configurados

| Componente | Configuração |
|------------|-------------|
| `PageLoading` | `type="page"`, `size="lg"` |
| `InlineLoading` | `type="inline"`, `size="sm"` |
| `OverlayLoading` | `type="overlay"`, `size="lg"` |
| `CardLoading` | `type="card"`, `showCard=true` |

## Tamanhos Disponíveis

| Tamanho | Dimensões | Uso Recomendado |
|---------|-----------|----------------|
| `sm` | 16px | Botões, elementos inline |
| `md` | 24px | Cards, seções |
| `lg` | 32px | Páginas, modais |
| `xl` | 48px | Tela cheia, splash screens |

## Variantes de Animação

| Variante | Descrição |
|----------|----------|
| `spinner` | Rotação circular (padrão) |
| `dots` | Pontos pulsantes sequenciais |
| `pulse` | Pulsação suave |
| `bounce` | Movimento de salto |

## Tipos de Posicionamento

| Tipo | Descrição |
|------|----------|
| `page` | Tela cheia com centralização |
| `inline` | Elemento inline (padrão) |
| `overlay` | Sobreposição com backdrop |
| `card` | Dentro de um card com padding |

## Casos de Uso Comuns

- ✅ Carregamento de páginas
- ✅ Requisições de API
- ✅ Upload/Download de arquivos
- ✅ Processamento de dados
- ✅ Estados de transição
- ✅ Feedback visual de operações

## Notas

- Componente altamente customizável
- Suporte a múltiplos contextos de uso
- Animações CSS otimizadas
- Acessibilidade considerada
- Componentes pré-configurados para casos comuns
- Fácil extensão para novos tipos