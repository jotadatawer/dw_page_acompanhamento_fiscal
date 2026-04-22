# FormField Component

O `FormField` é um componente versátil e reutilizável que oferece **uso opcional do React Hook Form** e suporte a múltiplos tipos de campos de formulário. Ele pode ser usado tanto como componente controlado tradicional quanto integrado com React Hook Form, fornecendo uma interface consistente para criar formulários com validação, estilização e funcionalidades avançadas.

## Características Principais

- **Uso Opcional do React Hook Form**: Pode ser usado com ou sem React Hook Form
- **Componente Controlado**: Suporte completo para uso como componente controlado tradicional
- **Múltiplos tipos de campo**: text, email, password, number, date, textarea, select, checkbox, switch e custom
- **Validação flexível**: Suporte a validação via React Hook Form ou validação customizada
- **Estilização consistente**: Design baseado no sistema shadcn/ui
- **Acessibilidade**: Labels apropriados e suporte a leitores de tela
- **Flexibilidade**: Suporte a campos customizados através de children
- **Responsividade**: Adaptação automática a diferentes tamanhos de tela

## Instalação

### Dependências Externas

```bash
npm install react react-hook-form
# ou
yarn add react react-hook-form
```

### TypeScript

Este componente requer TypeScript para funcionar corretamente.

**Nota:** Este componente utiliza componentes internos do projeto (UI components do shadcn/ui). Certifique-se de que os seguintes componentes estão disponíveis:
- `@/components/ui/label`
- `@/components/ui/input`
- `@/components/ui/textarea`
- `@/components/ui/select`
- `@/components/ui/checkbox`
- `@/components/ui/switch`
- `@/components/ui/form`

## Dependências Internas

- `@/components/ui/*` - Componentes de UI do shadcn/ui
- `@/lib/utils` - Utilitários (função `cn`)
- `react-hook-form` - Para integração com formulários

## Interfaces

### SelectOption

```typescript
interface SelectOption {
  value: string;
  label: string;
}
```

### FormFieldBaseProps

```typescript
interface FormFieldBaseProps {
  label: string;           // Rótulo do campo
  type: FieldType;         // Tipo do campo
  placeholder?: string;    // Texto de placeholder
  required?: boolean;      // Se o campo é obrigatório
  disabled?: boolean;      // Se o campo está desabilitado
  description?: string;    // Descrição adicional
  className?: string;      // Classes CSS customizadas
  options?: SelectOption[]; // Opções para select
  rows?: number;           // Número de linhas para textarea
  children?: ReactNode;    // Conteúdo customizado
}
```

### FormFieldWithControlProps (React Hook Form)

```typescript
interface FormFieldWithControlProps<F extends FieldValues> extends FormFieldBaseProps {
  control: Control<F>;     // Controle do React Hook Form
  name: FieldPath<F>;      // Nome do campo no formulário
}
```

### FormFieldControlledProps (Componente Controlado)

```typescript
interface FormFieldControlledProps extends FormFieldBaseProps {
  id: string;              // ID único do campo
  value?: string | number | boolean; // Valor atual
  onChange?: (value: any) => void;   // Callback de mudança
  error?: string;          // Mensagem de erro
}
```

## Propriedades Obrigatórias

### Sempre Obrigatórias
- `label` (string): Texto do rótulo do campo
- `type` (FieldType): Tipo do campo

### Para Uso com React Hook Form
- `control` (Control): Instância de controle do React Hook Form
- `name` (string): Nome do campo no formulário

### Para Uso como Componente Controlado
- `id` (string): Identificador único do campo
- `value` (string | number | boolean): Valor atual do campo
- `onChange` ((value: any) => void): Função para atualizar o valor

### Por Modo de Uso
- **Select**: `options` (SelectOption[]): Array de opções para campos select
- **Custom**: `children` (ReactNode): Conteúdo customizado para campos do tipo custom

## Tipos de Campo Suportados

- `text` - Campo de texto simples
- `email` - Campo de email
- `password` - Campo de senha
- `number` - Campo numérico
- `date` - Campo de data
- `textarea` - Área de texto
- `select` - Lista de seleção
- `checkbox` - Caixa de seleção
- `switch` - Interruptor
- `custom` - Campo customizado

## Exemplos de Uso

### 1. Uso com React Hook Form

```tsx
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import FormField from "@/components/common/FormField";

interface FormData {
  name: string;
  email: string;
}

function MyFormWithHookForm() {
  const form = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="name"
          label="Nome"
          type="text"
          placeholder="Digite seu nome"
          required
        />
        
        <FormField
          control={form.control}
          name="email"
          label="E-mail"
          type="email"
          placeholder="Digite seu e-mail"
          required
        />
        
        <button type="submit">Enviar</button>
      </form>
    </Form>
  );
}
```

### 2. Uso como Componente Controlado

```tsx
import { useState } from "react";
import FormField from "@/components/common/FormField";

function MyControlledForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: 0
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validação customizada
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Nome é obrigatório";
    if (!formData.email) newErrors.email = "E-mail é obrigatório";
    
    setErrors(newErrors);
    
    if (Object.keys(newErrors).length === 0) {
      console.log("Dados do formulário:", formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormField
        id="name"
        label="Nome"
        type="text"
        value={formData.name}
        onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
        error={errors.name}
        placeholder="Digite seu nome"
        required
      />
      
      <FormField
        id="email"
        label="E-mail"
        type="email"
        value={formData.email}
        onChange={(value) => setFormData(prev => ({ ...prev, email: value }))}
        error={errors.email}
        placeholder="Digite seu e-mail"
        required
      />
      
      <FormField
        id="age"
        label="Idade"
        type="number"
        value={formData.age}
        onChange={(value) => setFormData(prev => ({ ...prev, age: value }))}
        placeholder="Digite sua idade"
      />
      
      <button type="submit">Enviar</button>
    </form>
  );
}
```

### 2. React Hook Form - Campo Select

```tsx
const categoryOptions = [
  { value: "1", label: "Eletrônicos" },
  { value: "2", label: "Roupas" },
  { value: "3", label: "Livros" }
];

<InputFieldForm
  control={form.control}
  name="category"
  label="Categoria"
  type="select"
  options={categoryOptions}
  placeholder="Selecione uma categoria"
  required
/>
```

### 3. React Hook Form - Campos Especiais

```tsx
// Checkbox
<InputFieldForm
  control={form.control}
  name="acceptTerms"
  label="Aceito os termos e condições"
  type="checkbox"
/>

// Switch
<InputFieldForm
  control={form.control}
  name="notifications"
  label="Receber notificações"
  type="switch"
/>

// Textarea
<InputFieldForm
  control={form.control}
  name="description"
  label="Descrição"
  type="textarea"
  rows={4}
  placeholder="Digite uma descrição detalhada"
/>

// Number
<InputFieldForm
  control={form.control}
  name="price"
  label="Preço"
  type="number"
  placeholder="0.00"
/>
```

### 4. Componente Controlado - Uso Básico

```tsx
import { useState } from 'react';
import InputFieldForm from '@/components/common/FormField';

function ControlledForm() {
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categoryOptions = [
    { value: "1", label: "Categoria 1" },
    { value: "2", label: "Categoria 2" }
  ];

  return (
    <div>
      <InputFieldForm
        id="email"
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="Digite seu email"
        required
        error={errors.email}
      />
      
      <InputFieldForm
        id="category"
        label="Categoria"
        type="select"
        value={category}
        onChange={setCategory}
        options={categoryOptions}
        placeholder="Selecione uma categoria"
        error={errors.category}
      />
      
      <InputFieldForm
        id="acceptTerms"
        label="Aceito os termos"
        type="checkbox"
        value={acceptTerms}
        onChange={setAcceptTerms}
      />
    </div>
  );
}
```

### 3. Campo Customizado

#### Com React Hook Form:
```tsx
<FormField
  control={form.control}
  name="customField"
  label="Campo Customizado"
  type="custom"
>
  <div className="flex space-x-2">
    <input type="text" className="flex-1" />
    <button type="button">Ação</button>
  </div>
</FormField>
```

#### Como Componente Controlado:
```tsx
<FormField
  id="customField"
  label="Campo Customizado"
  type="custom"
  value={customValue}
  onChange={setCustomValue}
>
  <div className="flex space-x-2">
    <input 
      type="text" 
      className="flex-1"
      value={customValue}
      onChange={(e) => setCustomValue(e.target.value)}
    />
    <button type="button">Ação</button>
  </div>
</FormField>
```

### 4. Formulário Completo com Validação

#### Com React Hook Form e Zod:
```tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form } from "@/components/ui/form";
import FormField from "@/components/common/FormField";

const formSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  age: z.number().min(18, "Idade mínima é 18 anos"),
  bio: z.string().optional(),
  country: z.string().min(1, "Selecione um país"),
  newsletter: z.boolean(),
  notifications: z.boolean()
});

type FormData = z.infer<typeof formSchema>;

function CompleteFormWithHookForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      age: 0,
      bio: "",
      country: "",
      newsletter: false,
      notifications: false
    }
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  const countries = [
    { value: "br", label: "Brasil" },
    { value: "us", label: "Estados Unidos" },
    { value: "ca", label: "Canadá" }
  ];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          label="Nome Completo"
          type="text"
          placeholder="Digite seu nome completo"
          required
        />
        
        <FormField
          control={form.control}
          name="email"
          label="E-mail"
          type="email"
          placeholder="Digite seu e-mail"
          required
        />
        
        <FormField
          control={form.control}
          name="age"
          label="Idade"
          type="number"
          placeholder="Digite sua idade"
          required
        />
        
        <FormField
          control={form.control}
          name="bio"
          label="Biografia"
          type="textarea"
          placeholder="Conte um pouco sobre você"
          rows={4}
          description="Máximo 500 caracteres"
        />
        
        <FormField
          control={form.control}
          name="country"
          label="País"
          type="select"
          placeholder="Selecione seu país"
          options={countries}
          required
        />
        
        <FormField
          control={form.control}
          name="newsletter"
          label="Receber newsletter"
          type="checkbox"
          description="Receba nossas novidades por e-mail"
        />
        
        <FormField
          control={form.control}
          name="notifications"
          label="Notificações push"
          type="switch"
          description="Ativar notificações no navegador"
        />
        
        <button type="submit" className="w-full">
          Cadastrar
        </button>
      </form>
    </Form>
  );
}
```

#### Como Componente Controlado com Validação Customizada:
```tsx
import { useState } from "react";
import FormField from "@/components/common/FormField";

interface FormData {
  name: string;
  email: string;
  age: number;
  bio: string;
  country: string;
  newsletter: boolean;
  notifications: boolean;
}

function CompleteControlledForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    age: 0,
    bio: "",
    country: "",
    newsletter: false,
    notifications: false
  });
  
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = "Nome deve ter pelo menos 2 caracteres";
    }
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "E-mail inválido";
    }
    
    if (formData.age < 18) {
      newErrors.age = "Idade mínima é 18 anos";
    }
    
    if (!formData.country) {
      newErrors.country = "Selecione um país";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Dados válidos:", formData);
    }
  };

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpar erro do campo quando o usuário começar a digitar
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const countries = [
    { value: "br", label: "Brasil" },
    { value: "us", label: "Estados Unidos" },
    { value: "ca", label: "Canadá" }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField
        id="name"
        label="Nome Completo"
        type="text"
        value={formData.name}
        onChange={(value) => updateField('name', value)}
        error={errors.name}
        placeholder="Digite seu nome completo"
        required
      />
      
      <FormField
        id="email"
        label="E-mail"
        type="email"
        value={formData.email}
        onChange={(value) => updateField('email', value)}
        error={errors.email}
        placeholder="Digite seu e-mail"
        required
      />
      
      <FormField
        id="age"
        label="Idade"
        type="number"
        value={formData.age}
        onChange={(value) => updateField('age', value)}
        error={errors.age}
        placeholder="Digite sua idade"
        required
      />
      
      <FormField
        id="bio"
        label="Biografia"
        type="textarea"
        value={formData.bio}
        onChange={(value) => updateField('bio', value)}
        placeholder="Conte um pouco sobre você"
        rows={4}
        description="Máximo 500 caracteres"
      />
      
      <FormField
        id="country"
        label="País"
        type="select"
        value={formData.country}
        onChange={(value) => updateField('country', value)}
        error={errors.country}
        placeholder="Selecione seu país"
        options={countries}
        required
      />
      
      <FormField
        id="newsletter"
        label="Receber newsletter"
        type="checkbox"
        value={formData.newsletter}
        onChange={(value) => updateField('newsletter', value)}
        description="Receba nossas novidades por e-mail"
      />
      
      <FormField
        id="notifications"
        label="Notificações push"
        type="switch"
        value={formData.notifications}
        onChange={(value) => updateField('notifications', value)}
        description="Ativar notificações no navegador"
      />
      
      <button type="submit" className="w-full">
        Cadastrar
      </button>
    </form>
  );
}
```

## Funcionalidades Avançadas

### Customização de Estilos

#### Com React Hook Form:
```tsx
// Aplicar classes customizadas
<FormField
  control={form.control}
  name="customField"
  label="Campo Customizado"
  type="text"
  className="my-custom-field-class"
/>
```

#### Como Componente Controlado:
```tsx
<FormField
  id="customField"
  label="Campo Customizado"
  type="text"
  value={customValue}
  onChange={setCustomValue}
  className="my-custom-field-class"
/>
```

### Campos Desabilitados

#### Com React Hook Form:
```tsx
<FormField
  control={form.control}
  name="readOnlyField"
  label="Campo Somente Leitura"
  type="text"
  disabled
/>
```

#### Como Componente Controlado:
```tsx
<FormField
  id="readOnlyField"
  label="Campo Somente Leitura"
  type="text"
  value="Valor fixo"
  disabled
/>
```

### Tratamento de Erros Customizado

#### Com React Hook Form:
```tsx
// Validação customizada com React Hook Form
const validateField = (value: string) => {
  if (value.length < 3) {
    return 'Deve ter pelo menos 3 caracteres';
  }
  return true;
};

<FormField
  control={form.control}
  name="validatedField"
  label="Campo Validado"
  type="text"
  rules={{
    validate: validateField
  }}
/>
```

#### Como Componente Controlado:
```tsx
// Com componente controlado
const [fieldValue, setFieldValue] = useState('');
const [fieldError, setFieldError] = useState('');

const handleValidation = (value: string) => {
  if (value.length < 3) {
    setFieldError('Deve ter pelo menos 3 caracteres');
  } else {
    setFieldError('');
  }
};

<FormField
  id="validatedField"
  label="Campo Validado"
  type="text"
  value={fieldValue}
  onChange={(value) => {
    setFieldValue(value);
    handleValidation(value);
  }}
  error={fieldError}
/>
```

### Validação Condicional

#### Com React Hook Form:
```tsx
// Validação baseada em outros campos
const schema = z.object({
  hasAddress: z.boolean(),
  address: z.string().optional()
}).refine(data => {
  if (data.hasAddress && !data.address) {
    return false;
  }
  return true;
}, {
  message: "Endereço é obrigatório quando selecionado",
  path: ["address"]
});

<FormField
  control={form.control}
  name="hasAddress"
  label="Possui endereço"
  type="checkbox"
/>

{form.watch('hasAddress') && (
  <FormField
    control={form.control}
    name="address"
    label="Endereço"
    type="text"
    placeholder="Digite seu endereço"
  />
)}
```

#### Como Componente Controlado:
```tsx
const [hasAddress, setHasAddress] = useState(false);
const [address, setAddress] = useState("");
const [addressError, setAddressError] = useState("");

// Validação condicional
const validateAddress = () => {
  if (hasAddress && !address) {
    setAddressError("Endereço é obrigatório quando selecionado");
    return false;
  }
  setAddressError("");
  return true;
};

<FormField
  id="hasAddress"
  label="Possui endereço"
  type="checkbox"
  value={hasAddress}
  onChange={(value) => {
    setHasAddress(value);
    if (!value) {
      setAddress("");
      setAddressError("");
    }
  }}
/>

{hasAddress && (
  <FormField
    id="address"
    label="Endereço"
    type="text"
    value={address}
    onChange={(value) => {
      setAddress(value);
      if (addressError) validateAddress();
    }}
    error={addressError}
    placeholder="Digite seu endereço"
  />
)}
```

### Campos Dinâmicos

#### Com React Hook Form:
```tsx
import { useFieldArray } from "react-hook-form";

const { fields, append, remove } = useFieldArray({
  control: form.control,
  name: "items"
});

return (
  <div>
    {fields.map((field, index) => (
      <div key={field.id} className="flex gap-2 items-end">
        <FormField
          control={form.control}
          name={`items.${index}.name` as const}
          label={`Item ${index + 1}`}
          type="text"
          placeholder="Nome do item"
        />
        <button 
          type="button" 
          onClick={() => remove(index)}
          className="mb-2 px-2 py-1 bg-red-500 text-white rounded"
        >
          Remover
        </button>
      </div>
    ))}
    
    <button 
      type="button" 
      onClick={() => append({ name: "" })}
      className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
    >
      Adicionar Item
    </button>
  </div>
);
```

#### Como Componente Controlado:
```tsx
const [items, setItems] = useState([{ name: "" }]);

const addItem = () => {
  setItems(prev => [...prev, { name: "" }]);
};

const removeItem = (index: number) => {
  setItems(prev => prev.filter((_, i) => i !== index));
};

const updateItem = (index: number, value: string) => {
  setItems(prev => prev.map((item, i) => 
    i === index ? { ...item, name: value } : item
  ));
};

return (
  <div>
    {items.map((item, index) => (
      <div key={index} className="flex gap-2 items-end">
        <FormField
          id={`item-${index}`}
          label={`Item ${index + 1}`}
          type="text"
          value={item.name}
          onChange={(value) => updateItem(index, value)}
          placeholder="Nome do item"
        />
        {items.length > 1 && (
          <button 
            type="button" 
            onClick={() => removeItem(index)}
            className="mb-2 px-2 py-1 bg-red-500 text-white rounded"
          >
            Remover
          </button>
        )}
      </div>
    ))}
    
    <button 
      type="button" 
      onClick={addItem}
      className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
    >
      Adicionar Item
    </button>
  </div>
);
```

### Formatação de Valores

#### Com React Hook Form:
```tsx
// Campo de moeda
<FormField
  control={form.control}
  name="price"
  label="Preço"
  type="text"
  placeholder="R$ 0,00"
  onChange={(value) => {
    // Formatar como moeda
    const formatted = formatCurrency(value);
    form.setValue('price', formatted);
  }}
/>

// Campo de telefone
<FormField
  control={form.control}
  name="phone"
  label="Telefone"
  type="text"
  placeholder="(11) 99999-9999"
  onChange={(value) => {
    // Aplicar máscara de telefone
    const masked = applyPhoneMask(value);
    form.setValue('phone', masked);
  }}
/>
```

#### Como Componente Controlado:
```tsx
const [price, setPrice] = useState("");
const [phone, setPhone] = useState("");

// Funções de formatação
const formatCurrency = (value: string) => {
  // Implementação da formatação de moeda
  return value.replace(/\D/g, '').replace(/(\d)(\d{2})$/, '$1,$2').replace(/(?=(\d{3})+(\d{2})?$)/g, '.');
};

const applyPhoneMask = (value: string) => {
  // Implementação da máscara de telefone
  return value.replace(/\D/g, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
};

// Campo de moeda
<FormField
  id="price"
  label="Preço"
  type="text"
  value={price}
  onChange={(value) => {
    const formatted = formatCurrency(value);
    setPrice(formatted);
  }}
  placeholder="R$ 0,00"
/>

// Campo de telefone
<FormField
  id="phone"
  label="Telefone"
  type="text"
  value={phone}
  onChange={(value) => {
    const masked = applyPhoneMask(value);
    setPhone(masked);
  }}
  placeholder="(11) 99999-9999"
/>
```

## Dicas de Uso

### Gerais
1. **Sempre use TypeScript**: Aproveite a tipagem forte para evitar erros
2. **Escolha o modo adequado**: Use React Hook Form para formulários complexos com validação, componente controlado para casos simples
3. **Reutilização**: Crie componentes wrapper para casos específicos do seu projeto
4. **Performance**: Use `React.memo` em formulários grandes
5. **Acessibilidade**: Sempre forneça labels descritivos
6. **Testes**: Teste tanto a validação quanto a submissão dos formulários

### Para React Hook Form
1. **Validação no schema**: Prefira validação via Zod/Yup ao invés de validação manual
2. **Use defaultValues**: Sempre defina valores padrão para evitar componentes não controlados
3. **Watch com moderação**: Use `form.watch()` apenas quando necessário para evitar re-renders desnecessários

### Para Componente Controlado
1. **Estado centralizado**: Mantenha o estado do formulário em um objeto único
2. **Validação em tempo real**: Implemente validação conforme o usuário digita
3. **Limpeza de erros**: Limpe erros quando o usuário corrigir o campo

### Performance
- Use `React.memo` para componentes que renderizam muitos campos
- Para listas grandes de opções em select, considere implementar virtualização
- Evite criar arrays de opções dentro do render

### UX (Experiência do Usuário)
- Use placeholders descritivos
- Forneça descrições para campos complexos
- Marque campos obrigatórios claramente
- Use tipos de campo apropriados (email, number, date)

### Acessibilidade
- O componente já inclui labels associados corretamente
- IDs únicos são gerados automaticamente
- Mensagens de erro são anunciadas por screen readers

### TypeScript
- Use interfaces tipadas para dados do formulário
- Aproveite a inferência de tipos do React Hook Form
- Defina tipos específicos para opções de select

```tsx
// Exemplo de tipagem forte
interface UserFormData {
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  preferences: {
    notifications: boolean;
    theme: 'light' | 'dark';
  };
}

const form = useForm<UserFormData>();

// TypeScript irá validar os nomes dos campos
<InputFieldForm
  control={form.control}
  name="preferences.notifications" // ✅ Válido
  // name="invalidField" // ❌ Erro de TypeScript
  label="Notificações"
  type="checkbox"
/>
```

## Solução de Problemas

### React Hook Form

**Erro: "Cannot read property 'control' of undefined"**
- **Solução**: Certifique-se de que o componente está dentro de um `<Form>` do shadcn/ui

**Validação não está funcionando**
- **Solução**: Verifique se o schema Zod está correto e se o resolver está configurado

**Campos não estão sendo controlados**
- **Solução**: Verifique se está passando `control` e `name` corretamente

### Componente Controlado

**Campo não atualiza o valor**
- **Solução**: Certifique-se de que está passando `value`, `onChange` e `id`

**Erro de validação não aparece**
- **Solução**: Verifique se está passando a prop `error` com a mensagem

**Estado não sincroniza**
- **Solução**: Use a função de callback do setState para atualizações baseadas no estado anterior

### Gerais

**Estilos não estão sendo aplicados**
- **Solução**: Verifique se o Tailwind CSS está configurado corretamente

**Componente não renderiza**
- **Solução**: Verifique se todas as props obrigatórias estão sendo passadas

### Problema: Opções do select não aparecem

**Solução:**
```tsx
// ❌ Incorreto
<FormField
  type="select"
  // options não definido
/>

// ✅ Correto
<FormField
  type="select"
  options={[
    { value: "1", label: "Opção 1" },
    { value: "2", label: "Opção 2" }
  ]}
/>
```

### Problema: Checkbox/Switch não funciona corretamente

**Solução:**
- Para React Hook Form, use valores boolean no defaultValues
- Para componente controlado, certifique-se de que o valor inicial é boolean

```tsx
// ✅ Correto para React Hook Form
const form = useForm({
  defaultValues: {
    acceptTerms: false // boolean, não string
  }
});

// ✅ Correto para componente controlado
const [checked, setChecked] = useState(false); // boolean
```

### Problema: TypeScript mostra erros de tipo

**Solução:**
```tsx
// ❌ Tipo genérico não especificado
const form = useForm(); // any

// ✅ Tipo específico
interface FormData {
  name: string;
  email: string;
}

const form = useForm<FormData>();
```

### Problema: Campo customizado não renderiza

**Solução:**
```tsx
// ❌ Tipo custom sem children
<FormField
  type="custom"
  // children não definido
/>

// ✅ Tipo custom com children
<FormField
  type="custom"
>
  <div>Conteúdo customizado</div>
</FormField>
```

## Combinações de Propriedades

### Campos Obrigatórios com Validação

#### React Hook Form:
```tsx
<FormField
  control={form.control}
  name="email"
  label="Email"
  type="email"
  required
  placeholder="Digite seu email"
  description="Será usado para login"
/>
```

#### Componente Controlado:
```tsx
<FormField
  id="email"
  label="Email"
  type="email"
  value={email}
  onChange={setEmail}
  error={emailError}
  required
  placeholder="Digite seu email"
  description="Será usado para login"
/>
```

### Select com Placeholder

#### React Hook Form:
```tsx
<FormField
  control={form.control}
  name="category"
  label="Categoria"
  type="select"
  options={categories}
  placeholder="Selecione uma categoria"
  required
/>
```

#### Componente Controlado:
```tsx
<FormField
  id="category"
  label="Categoria"
  type="select"
  value={category}
  onChange={setCategory}
  options={categories}
  error={categoryError}
  placeholder="Selecione uma categoria"
  required
/>
```

### Textarea com Limite de Caracteres

#### React Hook Form:
```tsx
<FormField
  control={form.control}
  name="description"
  label="Descrição"
  type="textarea"
  rows={4}
  placeholder="Descreva o item"
  description="Máximo 500 caracteres"
/>
```

#### Componente Controlado:
```tsx
<FormField
  id="description"
  label="Descrição"
  type="textarea"
  value={description}
  onChange={setDescription}
  rows={4}
  placeholder="Descreva o item"
  description={`${description.length}/500 caracteres`}
/>
```

### Checkbox com Descrição

#### React Hook Form:
```tsx
<FormField
  control={form.control}
  name="acceptTerms"
  label="Aceito os termos e condições"
  type="checkbox"
  description="Leia nossos termos antes de aceitar"
/>
```

#### Componente Controlado:
```tsx
<FormField
  id="acceptTerms"
  label="Aceito os termos e condições"
  type="checkbox"
  value={acceptTerms}
  onChange={setAcceptTerms}
  description="Leia nossos termos antes de aceitar"
/>
```

### Campo Customizado Avançado

#### React Hook Form:
```tsx
<FormField
  control={form.control}
  name="customRange"
  label="Faixa de Valores"
  type="custom"
  description="Selecione um intervalo de valores"
>
  <div className="space-y-2">
    <input 
      type="range" 
      min="0" 
      max="100" 
      className="w-full" 
    />
    <div className="flex justify-between text-sm text-gray-500">
      <span>0</span>
      <span>50</span>
      <span>100</span>
    </div>
  </div>
</FormField>
```

#### Componente Controlado:
```tsx
<FormField
  id="customRange"
  label="Faixa de Valores"
  type="custom"
  value={rangeValue}
  onChange={setRangeValue}
  description="Selecione um intervalo de valores"
>
  <div className="space-y-2">
    <input 
      type="range" 
      min="0" 
      max="100" 
      value={rangeValue}
      onChange={(e) => setRangeValue(Number(e.target.value))}
      className="w-full" 
    />
    <div className="flex justify-between text-sm text-gray-500">
      <span>0</span>
      <span>{rangeValue}</span>
      <span>100</span>
    </div>
  </div>
</FormField>
```

## Combinações Válidas

### React Hook Form
- ✅ `control` + `name` + outras props opcionais
- ❌ `control` + `name` + `value` + `onChange` (conflito)

### Componente Controlado
- ✅ `id` + `value` + `onChange` + outras props opcionais
- ✅ `id` apenas (para campos read-only)
- ❌ `id` + `control` + `name` (conflito)

### Tipos Específicos
- `select`: Requer `options`
- `custom`: Requer `children`
- `textarea`: Pode usar `rows`
- `checkbox`/`switch`: Valor deve ser boolean