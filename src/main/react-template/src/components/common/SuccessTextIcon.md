# SuccessTextIcon Component

O `SuccessTextIcon` é um componente React simples e focado para exibir mensagens de sucesso com um ícone visual. Ele combina um ícone de check verde com texto para comunicar feedback positivo ao usuário.

## Características

- **Design minimalista**: Layout simples com ícone e texto alinhados
- **Feedback visual claro**: Ícone de check verde universalmente reconhecido
- **Consistência visual**: Cores coordenadas entre ícone e texto
- **Flexibilidade**: Aceita qualquer mensagem de texto
- **Responsivo**: Layout flexível que se adapta ao conteúdo
- **Acessibilidade**: Cores com bom contraste para legibilidade
- **Integração Lucide**: Utiliza ícones do Lucide React
- **Tipagem TypeScript**: Interface simples e bem definida

## Dependências

```typescript
import { CircleCheck } from "lucide-react";
```

## Interface

```typescript
interface SuccessTextIconProps {
  message: string;                  // Mensagem de sucesso a ser exibida
}
```

## Exemplos de Uso

### Uso Básico
```tsx
import { SuccessTextIcon } from '@/components/common/SuccessTextIcon';

function SuccessMessage() {
  return (
    <SuccessTextIcon message="Operação realizada com sucesso!" />
  );
}
```

### Feedback de Formulários
```tsx
function FormSuccess() {
  return (
    <div className="space-y-2">
      <SuccessTextIcon message="Dados salvos com sucesso" />
      <SuccessTextIcon message="Email enviado" />
      <SuccessTextIcon message="Perfil atualizado" />
    </div>
  );
}
```

### Confirmação de Ações
```tsx
function ActionConfirmation({ action }: { action: string }) {
  return (
    <div className="p-4 bg-green-50 rounded-lg">
      <SuccessTextIcon message={`${action} executada com sucesso`} />
    </div>
  );
}

// Uso
<ActionConfirmation action="Exclusão" />
<ActionConfirmation action="Atualização" />
<ActionConfirmation action="Criação" />
```

### Lista de Sucessos
```tsx
function SuccessList({ items }: { items: string[] }) {
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <SuccessTextIcon key={index} message={item} />
      ))}
    </div>
  );
}

// Uso
const successItems = [
  "Arquivo carregado",
  "Dados validados",
  "Processo concluído"
];

<SuccessList items={successItems} />
```

### Em Cards de Status
```tsx
function StatusCard({ title, isSuccess, message }: any) {
  return (
    <div className="p-4 border rounded-lg">
      <h3 className="font-semibold mb-2">{title}</h3>
      {isSuccess && (
        <SuccessTextIcon message={message} />
      )}
    </div>
  );
}

// Uso
<StatusCard 
  title="Upload de Arquivo" 
  isSuccess={true} 
  message="Arquivo processado com sucesso" 
/>
```

### Notificações Toast
```tsx
function SuccessToast({ message, onClose }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-white border border-green-200 rounded-lg shadow-lg">
      <SuccessTextIcon message={message} />
      <button onClick={onClose} className="ml-4 text-gray-400 hover:text-gray-600">
        ×
      </button>
    </div>
  );
}

// Uso
<SuccessToast 
  message="Configurações salvas" 
  onClose={() => console.log('Toast fechado')} 
/>
```

### Validação de Campos
```tsx
function FieldValidation({ isValid, message }: any) {
  if (!isValid) return null;
  
  return (
    <div className="mt-1">
      <SuccessTextIcon message={message} />
    </div>
  );
}

// Uso em formulário
function FormField() {
  const [email, setEmail] = useState('');
  const isValidEmail = email.includes('@');
  
  return (
    <div>
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Digite seu email"
      />
      <FieldValidation 
        isValid={isValidEmail} 
        message="Email válido" 
      />
    </div>
  );
}
```

### Etapas de Processo
```tsx
function ProcessSteps({ completedSteps }: { completedSteps: string[] }) {
  return (
    <div className="space-y-3">
      {completedSteps.map((step, index) => (
        <div key={index} className="flex items-center">
          <span className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs mr-3">
            {index + 1}
          </span>
          <SuccessTextIcon message={step} />
        </div>
      ))}
    </div>
  );
}

// Uso
const steps = [
  "Dados coletados",
  "Validação concluída",
  "Processamento finalizado"
];

<ProcessSteps completedSteps={steps} />
```

### Feedback de API
```tsx
function ApiResponse({ response }: { response: any }) {
  if (response.success) {
    return (
      <div className="p-3 bg-green-50 border border-green-200 rounded">
        <SuccessTextIcon message={response.message || "Operação bem-sucedida"} />
      </div>
    );
  }
  
  return null;
}

// Uso
<ApiResponse response={{ success: true, message: "Dados atualizados" }} />
```

### Lista de Verificação
```tsx
function Checklist({ items }: { items: Array<{text: string, completed: boolean}> }) {
  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index}>
          {item.completed ? (
            <SuccessTextIcon message={item.text} />
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border border-gray-300 rounded" />
              <span className="text-gray-600">{item.text}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Uso
const checklistItems = [
  { text: "Documentos enviados", completed: true },
  { text: "Pagamento processado", completed: true },
  { text: "Confirmação recebida", completed: false }
];

<Checklist items={checklistItems} />
```

### Com Animação
```tsx
function AnimatedSuccess({ message, show }: { message: string, show: boolean }) {
  return (
    <div className={`transition-all duration-300 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
      <SuccessTextIcon message={message} />
    </div>
  );
}

// Uso
<AnimatedSuccess message="Salvo!" show={isSaved} />
```

## Props

| Prop | Tipo | Obrigatório | Descrição |
|------|------|-------------|----------|
| `message` | `string` | ✅ | Mensagem de sucesso a ser exibida |

## Layout e Estrutura

### Container
- **Layout**: `flex items-center gap-2`
- **Alinhamento**: Ícone e texto centralizados verticalmente
- **Espaçamento**: Gap de 2 unidades entre ícone e texto

### Ícone
- **Componente**: `CircleCheck` do Lucide React
- **Tamanho**: `w-4 h-4` (16x16px)
- **Cor**: `text-green-500`

### Texto
- **Cor**: `text-green-500`
- **Conteúdo**: Mensagem fornecida via props

## Estilização

### Cores
- **Verde padrão**: `text-green-500`
- **Consistência**: Ícone e texto usam a mesma cor
- **Contraste**: Cor otimizada para legibilidade

### Responsividade
- Layout flexível se adapta ao tamanho do texto
- Ícone mantém tamanho fixo para consistência
- Funciona bem em diferentes containers

## Casos de Uso Comuns

- **Feedback de formulários**: Confirmação de dados salvos
- **Notificações**: Mensagens de sucesso em toasts
- **Validação**: Confirmação de campos válidos
- **Processos**: Etapas concluídas com sucesso
- **APIs**: Feedback de operações bem-sucedidas
- **Uploads**: Confirmação de arquivos processados
- **Configurações**: Confirmação de alterações salvas
- **Checklists**: Itens marcados como concluídos

## Notas

- Componente focado em simplicidade e reutilização
- Cor verde universalmente associada ao sucesso
- Ícone CircleCheck fornece feedback visual claro
- Layout flexível permite uso em diversos contextos
- Pode ser facilmente customizado via CSS classes externas
- Ideal para micro-interações e feedback imediato