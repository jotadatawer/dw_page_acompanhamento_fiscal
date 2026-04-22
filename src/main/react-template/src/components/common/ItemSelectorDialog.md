# ItemSelectorDialog

Um componente genérico e reutilizável para seleção de itens com funcionalidades de busca, ordenação e seleção múltipla.

## Características

- **Genérico**: Funciona com qualquer tipo de dados TypeScript
- **Busca**: Permite busca em diferentes campos configuráveis
- **Ordenação**: Suporte a ordenação crescente/decrescente por diferentes campos
- **Seleção múltipla**: Interface intuitiva com checkboxes
- **Customizável**: Renderização personalizada para cada item
- **Responsivo**: Interface adaptável para diferentes tamanhos de tela

## Uso Básico

```tsx
import ItemSelectorDialog, { SearchField, SortField } from '@/components/common/ItemSelectorDialog';

// Definir o tipo de dados
interface MyItem {
  id: string;
  name: string;
  category: string;
  createdAt: Date;
}

// Configurar campos de busca
const searchFields: SearchField[] = [
  { key: 'name', label: 'Nome', placeholder: 'Buscar por nome...' },
  { key: 'category', label: 'Categoria', placeholder: 'Buscar por categoria...' }
];

// Configurar campos de ordenação
const sortFields: SortField[] = [
  { key: 'name', label: 'Nome' },
  { key: 'category', label: 'Categoria' },
  { key: 'createdAt', label: 'Data de Criação' }
];

// Função para renderizar cada item
const renderItem = (item: MyItem, isSelected: boolean) => (
  <div>
    <h4>{item.name}</h4>
    <p>{item.category}</p>
  </div>
);

// Botão trigger
const triggerButton = (
  <Button>Selecionar Itens</Button>
);

// Usar o componente
<ItemSelectorDialog<MyItem>
  items={myItems}
  isLoading={isLoading}
  error={error}
  searchFields={searchFields}
  sortFields={sortFields}
  getItemId={(item) => item.id}
  renderItem={renderItem}
  title="Selecionar Itens"
  triggerButton={triggerButton}
  onSelect={(selectedItems) => {
    console.log('Itens selecionados:', selectedItems);
  }}
  defaultSearchField="name"
  defaultSortField="name"
/>
```

## Props

### Obrigatórias

| Prop | Tipo | Descrição |
|------|------|----------|
| `items` | `T[]` | Array de itens para seleção |
| `searchFields` | `SearchField[]` | Configuração dos campos de busca |
| `sortFields` | `SortField[]` | Configuração dos campos de ordenação |
| `getItemId` | `(item: T) => string` | Função para obter ID único do item |
| `renderItem` | `(item: T, isSelected: boolean) => ReactNode` | Função para renderizar cada item |
| `title` | `string` | Título do diálogo |
| `triggerButton` | `ReactNode` | Botão que abre o diálogo |

### Opcionais

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `isLoading` | `boolean` | `false` | Estado de carregamento |
| `error` | `string \| Error \| null` | `null` | Erro a ser exibido |
| `onSelect` | `(selectedItems: T[]) => void` | - | Callback quando itens são selecionados |
| `maxHeight` | `string` | `"max-h-96"` | Altura máxima da lista |
| `defaultSearchField` | `string` | - | Campo de busca padrão |
| `defaultSortField` | `string` | - | Campo de ordenação padrão |
| `defaultSortDirection` | `'asc' \| 'desc'` | `'asc'` | Direção de ordenação padrão |

## Tipos

### SearchField
```tsx
interface SearchField {
  key: string;        // Chave do campo no objeto
  label: string;      // Label exibido na interface
  placeholder?: string; // Placeholder do input de busca
}
```

### SortField
```tsx
interface SortField {
  key: string;   // Chave do campo no objeto
  label: string; // Label exibido na interface
}
```

## Exemplos de Uso

### 1. Seletor de Produtos

Veja o arquivo `ItemSelectorDialog.example.tsx` para um exemplo completo de como usar o componente com dados de produtos.

### 2. Seletor de Faturas (Caso Real)

O componente `SelecionarOCFaturar.tsx` foi refatorado para usar este componente genérico, demonstrando como migrar de um componente específico para o genérico.

## Funcionalidades

### Busca
- Busca em tempo real conforme o usuário digita
- Seleção do campo de busca via dropdown
- Busca case-insensitive
- Placeholder dinâmico baseado no campo selecionado

### Ordenação
- Ordenação por qualquer campo configurado
- Suporte a ordenação crescente/decrescente
- Detecção automática do tipo de dados (string, number, Date)
- Botão visual para alternar direção da ordenação

### Seleção
- Seleção múltipla com checkboxes
- Indicador visual de itens selecionados
- Contador de itens selecionados
- Botões para limpar seleção e confirmar

### Estados
- Estado de carregamento com spinner
- Tratamento de erros
- Estado vazio com mensagem informativa
- Contador total de itens encontrados

## Customização

### Renderização de Itens
A função `renderItem` permite total customização de como cada item é exibido:

```tsx
const renderItem = (item: MyItem, isSelected: boolean) => (
  <div className={`custom-item ${isSelected ? 'selected' : ''}`}>
    {/* Seu layout customizado aqui */}
  </div>
);
```

### Botão Trigger
O botão que abre o diálogo é totalmente customizável:

```tsx
const triggerButton = (
  <Button variant="outline" size="lg">
    <Icon className="w-4 h-4" />
    Texto Customizado
  </Button>
);
```

### Altura da Lista
Controle a altura máxima da lista de itens:

```tsx
<ItemSelectorDialog
  maxHeight="max-h-80" // ou qualquer classe Tailwind
  // ... outras props
/>
```

## Migração

Para migrar um componente específico para usar o `ItemSelectorDialog`:

1. **Identifique os dados**: Defina o tipo TypeScript dos seus itens
2. **Configure campos**: Crie arrays de `SearchField` e `SortField`
3. **Implemente renderização**: Crie a função `renderItem`
4. **Substitua o componente**: Troque o código antigo pelo `ItemSelectorDialog`
5. **Teste**: Verifique se todas as funcionalidades funcionam corretamente

## Benefícios da Reutilização

- **Consistência**: Interface uniforme em toda a aplicação
- **Manutenibilidade**: Correções e melhorias em um só lugar
- **Produtividade**: Desenvolvimento mais rápido de novas funcionalidades
- **Testabilidade**: Testes centralizados para funcionalidades comuns
- **Acessibilidade**: Implementação única de boas práticas de acessibilidade