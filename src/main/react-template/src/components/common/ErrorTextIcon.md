# ErrorTextIcon

Componente simples para exibir mensagens de erro com ícone de alerta. Ideal para validações de formulário e feedback de erro.

## Características

- ✅ Ícone de alerta consistente
- ✅ Estilização de erro padronizada
- ✅ Interface simples e direta
- ✅ Cores temáticas (vermelho)

## Dependências

```bash
npm install lucide-react
```

## Interface

```typescript
interface ErrorTextIconProps {
  message: string;  // Mensagem de erro a ser exibida
}
```

## Uso Básico

```tsx
import { ErrorTextIcon } from '@/components/common/ErrorTextIcon';

function FormExample() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (value: string) => {
    if (!value) {
      setError('Email é obrigatório');
    } else if (!/\S+@\S+\.\S+/.test(value)) {
      setError('Email inválido');
    } else {
      setError('');
    }
  };

  return (
    <div className="space-y-2">
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          validateEmail(e.target.value);
        }}
        className={`border rounded px-3 py-2 ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <ErrorTextIcon message={error} />}
    </div>
  );
}
```

## Exemplos de Uso

### Validação de Formulário

```tsx
import { ErrorTextIcon } from '@/components/common/ErrorTextIcon';
import { useState } from 'react';

function LoginForm() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({ email: '', password: '' });

  const validateForm = () => {
    const newErrors = { email: '', password: '' };
    
    if (!formData.email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Formato de email inválido';
    }
    
    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Senha deve ter pelo menos 6 caracteres';
    }
    
    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Processar login
      console.log('Login válido');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          className="w-full border rounded px-3 py-2"
        />
        {errors.email && <ErrorTextIcon message={errors.email} />}
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">Senha</label>
        <input
          type="password"
          value={formData.password}
          onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
          className="w-full border rounded px-3 py-2"
        />
        {errors.password && <ErrorTextIcon message={errors.password} />}
      </div>
      
      <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">
        Entrar
      </button>
    </form>
  );
}
```

### Feedback de API

```tsx
function UserProfile() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  const fetchUser = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await api.get('/user/profile');
      setUser(response.data);
    } catch (err) {
      setError('Erro ao carregar perfil do usuário');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Perfil do Usuário</h2>
      
      {error && <ErrorTextIcon message={error} />}
      
      {loading ? (
        <p>Carregando...</p>
      ) : user ? (
        <div>
          <p>Nome: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      ) : (
        <button onClick={fetchUser} className="bg-blue-500 text-white px-4 py-2 rounded">
          Carregar Perfil
        </button>
      )}
    </div>
  );
}
```

### Lista de Erros

```tsx
function ErrorList({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-red-700">Erros encontrados:</h3>
      {errors.map((error, index) => (
        <ErrorTextIcon key={index} message={error} />
      ))}
    </div>
  );
}

// Uso
function FormWithMultipleErrors() {
  const [errors, setErrors] = useState([
    'Email é obrigatório',
    'Senha deve ter pelo menos 8 caracteres',
    'Confirmação de senha não confere'
  ]);

  return (
    <div className="space-y-4">
      <h2>Cadastro</h2>
      {/* Campos do formulário */}
      <ErrorList errors={errors} />
    </div>
  );
}
```

### Em Cards de Erro

```tsx
import { Card, CardContent } from '@/components/ui/card';

function ErrorCard({ title, message }: { title: string; message: string }) {
  return (
    <Card className="border-red-200 bg-red-50">
      <CardContent className="pt-6">
        <h3 className="font-medium text-red-900 mb-2">{title}</h3>
        <ErrorTextIcon message={message} />
      </CardContent>
    </Card>
  );
}

// Uso
function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ErrorCard 
        title="Falha na Sincronização" 
        message="Não foi possível sincronizar os dados com o servidor"
      />
      <ErrorCard 
        title="Limite Excedido" 
        message="Você atingiu o limite de requisições por minuto"
      />
    </div>
  );
}
```

## Props

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|----------|
| `message` | `string` | ✅ | Mensagem de erro a ser exibida |

## Estilização

### Classes CSS Aplicadas

- **Container**: `flex items-center gap-2`
- **Ícone**: `w-4 h-4 text-red-500`
- **Texto**: `text-red-500`

### Customização

Para customizar o estilo, você pode criar uma versão modificada:

```tsx
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

export function CustomErrorTextIcon({ 
  message, 
  className,
  iconClassName,
  textClassName 
}: {
  message: string;
  className?: string;
  iconClassName?: string;
  textClassName?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <CircleAlert className={cn("w-4 h-4 text-red-500", iconClassName)} />
      <span className={cn("text-red-500", textClassName)}>{message}</span>
    </div>
  );
}
```

## Variações de Cor

```tsx
// Versão com diferentes severidades
export function AlertTextIcon({ 
  message, 
  severity = 'error' 
}: { 
  message: string; 
  severity?: 'error' | 'warning' | 'info';
}) {
  const styles = {
    error: 'text-red-500',
    warning: 'text-yellow-500',
    info: 'text-blue-500'
  };

  return (
    <div className="flex items-center gap-2">
      <CircleAlert className={`w-4 h-4 ${styles[severity]}`} />
      <span className={styles[severity]}>{message}</span>
    </div>
  );
}
```

## Casos de Uso Comuns

- ✅ Validação de formulários
- ✅ Feedback de erros de API
- ✅ Mensagens de validação em tempo real
- ✅ Alertas de sistema
- ✅ Notificações de erro
- ✅ Estados de erro em componentes

## Notas

- Componente muito simples e focado
- Usa o ícone `CircleAlert` do Lucide React
- Cores seguem o padrão de erro (vermelho)
- Pode ser facilmente estendido para outros tipos de alerta
- Ideal para uso consistente em toda a aplicação