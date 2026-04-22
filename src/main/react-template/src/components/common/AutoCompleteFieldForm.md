# AutoCompleteFieldForm

Um componente React versátil de autocomplete/combobox que suporta tanto integração com React Hook Form quanto uso controlado independente. Oferece busca local e remota com debounce, carregamento assíncrono e interface customizável.

## Características

- ✅ **Integração com React Hook Form**: Funciona perfeitamente com `react-hook-form`
- ✅ **Componente Controlado**: Pode ser usado independentemente sem formulários
- ✅ **Busca Local**: Filtragem client-side em listas estáticas
- ✅ **Busca Remota**: Suporte a APIs com debounce e controle de abort
- ✅ **TypeScript**: Totalmente tipado com generics
- ✅ **Acessibilidade**: Implementado com Radix UI primitives
- ✅ **Customizável**: Múltiplas opções de configuração e styling

## Instalação

O componente utiliza as seguintes dependências:

```bash
npm install react-hook-form @radix-ui/react-popover @radix-ui/react-command lucide-react
```

## Tipos de Uso

### 1. Com React Hook Form (Recomendado)

Para uso em formulários com validação e controle de estado automático.

### 2. Componente Controlado

Para uso independente onde você gerencia o estado manualmente.

## Props Principais

### Props Base (ComboboxBaseProps)

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `label` | `React.ReactNode` | - | Label do campo |
| `options` | `readonly TOption[]` | `[]` | Lista estática de opções |
| `getOptionValue` | `(option: TOption) => string \| number` | - | **Obrigatório**: Extrai o valor para armazenar |
| `getOptionLabel` | `(option: TOption) => string` | - | **Obrigatório**: Extrai o texto a exibir |
| `getOptionKey` | `(option: TOption) => React.Key` | `getOptionValue` | Chave única para React |
| `placeholder` | `string` | `"Selecione..."` | Placeholder do botão |
| `searchPlaceholder` | `string` | `"Buscar..."` | Placeholder da busca |
| `disabled` | `boolean` | `false` | Desabilita o campo |
| `className` | `string` | - | Classes CSS para o botão |
| `requiredMark` | `boolean` | `false` | Mostra asterisco (*) no label |

### Props para React Hook Form

| Prop | Tipo | Descrição |
|------|------|-----------|
| `control` | `Control<F>` | **Obrigatório**: Controle do react-hook-form |
| `name` | `FieldPath<F>` | **Obrigatório**: Nome do campo no formulário |
| `onOptionSelected` | `function` | Callback quando uma opção é selecionada |

### Props para Componente Controlado

| Prop | Tipo | Descrição |
|------|------|-----------|
| `value` | `string \| number` | Valor atual selecionado |
| `onChange` | `(value) => void` | Callback para mudanças de valor |
| `onOptionSelected` | `function` | Callback quando uma opção é selecionada |

### Props para Busca Remota

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|-----------|
| `fetchOptions` | `function` | - | Função para buscar opções remotamente |
| `serverSearch` | `boolean` | `true` | Habilita busca no servidor |
| `debounceMs` | `number` | `300` | Tempo de debounce em ms |
| `minChars` | `number` | `0` | Mínimo de caracteres para buscar |
| `fetchOnOpen` | `boolean` | `true` | Busca ao abrir o popover |
| `onFetchError` | `(error) => void` | - | Callback para erros de busca |

## Exemplos de Uso

### 1. React Hook Form - Opções Estáticas

```tsx
import { useForm } from 'react-hook-form';
import { AutoCompleteFieldForm } from '@/components/common/AutoCompleteFieldForm';

interface FormData {
  fornecedorId: string;
  fornecedorNome: string;
}

interface Fornecedor {
  id: string;
  nome: string;
  cnpj: string;
}

const fornecedores: Fornecedor[] = [
  { id: '1', nome: 'Fornecedor A', cnpj: '11.111.111/0001-11' },
  { id: '2', nome: 'Fornecedor B', cnpj: '22.222.222/0001-22' },
];

function MeuFormulario() {
  const form = useForm<FormData>();

  return (
    <form>
      <AutoCompleteFieldForm
        control={form.control}
        name="fornecedorId"
        label="Fornecedor"
        placeholder="Selecione um fornecedor..."
        options={fornecedores}
        getOptionValue={(fornecedor) => fornecedor.id}
        getOptionLabel={(fornecedor) => fornecedor.nome}
        requiredMark
        onOptionSelected={({ option, setValue }) => {
          // Preenche automaticamente o nome do fornecedor
          setValue('fornecedorNome', option.nome);
        }}
      />
    </form>
  );
}
```

### 2. React Hook Form - Busca Remota

```tsx
import { useForm } from 'react-hook-form';
import { AutoCompleteFieldForm } from '@/components/common/AutoCompleteFieldForm';

interface FormData {
  produtoId: string;
  produtoDescricao: string;
}

interface Produto {
  id: string;
  codigo: string;
  descricao: string;
  preco: number;
}

function FormularioProduto() {
  const form = useForm<FormData>();

  const buscarProdutos = async ({ query, signal }: { query: string; signal: AbortSignal }) => {
    const response = await fetch(
      `/api/produtos?search=${encodeURIComponent(query)}`,
      { signal }
    );
    
    if (!response.ok) {
      throw new Error('Erro ao buscar produtos');
    }
    
    return (await response.json()) as Produto[];
  };

  return (
    <form>
      <AutoCompleteFieldForm
        control={form.control}
        name="produtoId"
        label="Produto"
        placeholder="Digite para buscar produtos..."
        searchPlaceholder="Buscar por código ou descrição..."
        getOptionValue={(produto) => produto.id}
        getOptionLabel={(produto) => `${produto.codigo} - ${produto.descricao}`}
        fetchOptions={buscarProdutos}
        serverSearch
        debounceMs={500}
        minChars={2}
        onOptionSelected={({ option, setValue }) => {
          setValue('produtoDescricao', option.descricao);
        }}
        onFetchError={(error) => {
          console.error('Erro ao buscar produtos:', error);
        }}
      />
    </form>
  );
}
```

### 3. Componente Controlado - Opções Estáticas

```tsx
import { useState } from 'react';
import { AutoCompleteFieldForm } from '@/components/common/AutoCompleteFieldForm';

interface Categoria {
  id: string;
  nome: string;
  cor: string;
}

const categorias: Categoria[] = [
  { id: '1', nome: 'Eletrônicos', cor: 'blue' },
  { id: '2', nome: 'Roupas', cor: 'green' },
  { id: '3', nome: 'Casa', cor: 'orange' },
];

function SeletorCategoria() {
  const [categoriaId, setCategoriaId] = useState<string | undefined>();
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<Categoria | null>(null);

  return (
    <div>
      <AutoCompleteFieldForm
        value={categoriaId}
        onChange={setCategoriaId}
        label="Categoria do Produto"
        placeholder="Escolha uma categoria..."
        options={categorias}
        getOptionValue={(categoria) => categoria.id}
        getOptionLabel={(categoria) => categoria.nome}
        onOptionSelected={({ option }) => {
          setCategoriaSelecionada(option);
        }}
      />
      
      {categoriaSelecionada && (
        <div className="mt-4 p-4 border rounded">
          <h3>Categoria Selecionada:</h3>
          <p><strong>Nome:</strong> {categoriaSelecionada.nome}</p>
          <p><strong>Cor:</strong> {categoriaSelecionada.cor}</p>
        </div>
      )}
    </div>
  );
}
```

### 4. Componente Controlado - Busca Remota

```tsx
import { useState } from 'react';
import { AutoCompleteFieldForm } from '@/components/common/AutoCompleteFieldForm';

interface Cliente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
}

function BuscadorCliente() {
  const [clienteId, setClienteId] = useState<string | undefined>();
  const [clienteInfo, setClienteInfo] = useState<Cliente | null>(null);

  const buscarClientes = async ({ query, signal }: { query: string; signal: AbortSignal }) => {
    const response = await fetch(
      `/api/clientes?q=${encodeURIComponent(query)}`,
      { signal }
    );
    
    if (!response.ok) {
      throw new Error('Falha na busca de clientes');
    }
    
    return (await response.json()) as Cliente[];
  };

  return (
    <div className="space-y-4">
      <AutoCompleteFieldForm
        value={clienteId}
        onChange={setClienteId}
        label="Cliente"
        placeholder="Digite o nome do cliente..."
        searchPlaceholder="Buscar clientes..."
        getOptionValue={(cliente) => cliente.id}
        getOptionLabel={(cliente) => `${cliente.nome} (${cliente.email})`}
        fetchOptions={buscarClientes}
        serverSearch
        debounceMs={300}
        minChars={3}
        fetchOnOpen={false}
        onOptionSelected={({ option }) => {
          setClienteInfo(option);
        }}
        onFetchError={(error) => {
          alert('Erro ao buscar clientes. Tente novamente.');
        }}
      />
      
      {clienteInfo && (
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold mb-2">Informações do Cliente:</h3>
          <p><strong>Nome:</strong> {clienteInfo.nome}</p>
          <p><strong>Email:</strong> {clienteInfo.email}</p>
          <p><strong>Telefone:</strong> {clienteInfo.telefone}</p>
        </div>
      )}
    </div>
  );
}
```

## Funcionalidades Avançadas

### Callback onOptionSelected

O callback `onOptionSelected` é executado sempre que uma opção é selecionada e recebe diferentes parâmetros dependendo do modo de uso:

**Com React Hook Form:**
```tsx
onOptionSelected={({ option, value, label, setValue }) => {
  // option: objeto completo selecionado
  // value: valor extraído por getOptionValue
  // label: texto extraído por getOptionLabel  
  // setValue: função do react-hook-form para atualizar outros campos
  
  setValue('outroCampo', option.propriedade);
}}
```

**Componente Controlado:**
```tsx
onOptionSelected={({ option, value, label }) => {
  // option: objeto completo selecionado
  // value: valor extraído por getOptionValue
  // label: texto extraído por getOptionLabel
  
  console.log('Selecionado:', { option, value, label });
}}
```

### Controle de Erros

Para busca remota, você pode tratar erros usando `onFetchError`:

```tsx
<AutoCompleteFieldForm
  // ... outras props
  fetchOptions={minhaFuncaoDeBusca}
  onFetchError={(error) => {
    if (error.name === 'AbortError') {
      // Requisição foi cancelada (normal)
      return;
    }
    
    // Tratar outros erros
    console.error('Erro na busca:', error);
    toast.error('Falha ao buscar dados. Tente novamente.');
  }}
/>
```

### Customização de Estilo

```tsx
<AutoCompleteFieldForm
  // ... outras props
  className="w-full max-w-md" // Classes para o botão trigger
  popoverAlign="end" // Alinhamento do popover: "start" | "center" | "end"
/>
```

## Dicas de Uso

1. **Performance**: Para listas grandes (>1000 itens), prefira busca remota com `serverSearch={true}`

2. **UX**: Configure `minChars` adequadamente para evitar muitas requisições desnecessárias

3. **Debounce**: Ajuste `debounceMs` baseado na latência da sua API (300-500ms é um bom padrão)

4. **Acessibilidade**: O componente já inclui ARIA labels e navegação por teclado

5. **TypeScript**: Use generics para tipagem forte:
   ```tsx
   <AutoCompleteFieldForm<FormData, MinhaInterface>
     // ... props
   />
   ```

## Troubleshooting

### Problema: Opções não aparecem
- Verifique se `getOptionValue` e `getOptionLabel` estão retornando valores válidos
- Para busca remota, verifique se `fetchOptions` está retornando um array

### Problema: Busca não funciona
- Certifique-se de que `serverSearch={true}` para busca remota
- Verifique se `minChars` não está muito alto
- Confirme que `fetchOptions` não está lançando erros

### Problema: Valor não é salvo no formulário
- Verifique se o `name` corresponde à estrutura do seu formulário
- Confirme que `control` está sendo passado corretamente
- Use React DevTools para inspecionar o estado do formulário

## Contribuição

Para contribuir com melhorias:

1. Mantenha a compatibilidade com ambos os modos (form e controlado)
2. Adicione testes para novas funcionalidades
3. Atualize a documentação com exemplos
4. Siga os padrões de TypeScript existentes