# Componentes Comuns

Esta pasta contém componentes reutilizáveis que são utilizados em todo o projeto. Estes componentes foram criados para garantir consistência visual, reutilização de código e facilitar a manutenção.

## Sistema de Navegação Dinâmica

O projeto utiliza um sistema de navegação dinâmica baseado em configuração. As rotas e menus são gerados automaticamente a partir do arquivo `/src/config/navigation.tsx`, permitindo:

- **Rotas automáticas**: Criação de rotas sem necessidade de configuração manual no App.tsx
- **Menu dinâmico**: Sidebar gerada automaticamente com base na configuração
- **Componentes flexíveis**: Cada rota pode renderizar qualquer componente React
- **Integração com Layout**: Aplicação automática do layout padrão em todas as rotas
- **Controle de visibilidade**: Opção de ocultar itens do menu mantendo a rota ativa

## Índice

### Sistema de Navegação

- [Configuração de Navegação](#configuração-de-navegação)
- [Estrutura do Menu](#estrutura-do-menu)

### Componentes Comuns

- [PageHeader](#pageheader)
- [SearchBar](#searchbar)
- [StatCard](#statcard)
- [StatusBadge](#statusbadge)
- [ActionButtons](#actionbuttons)
- [DataTable](#datatable)
- [CardView](#cardview)
- [CardGrid](#cardgrid)
- [FormField](#formfield)
- [ThemeToggle](#themetoggle)
- [ListPage](#listpage)
- [NavigationCard](#navigationcard)
- [UnderConstruction](#underconstruction)

### Componentes de Layout

- [Layout](#layout)
- [Header](#header)
- [Sidebar](#sidebar)

## Configuração de Navegação

O sistema de navegação é baseado em um arquivo de configuração centralizado que define tanto as rotas quanto a estrutura do menu lateral.

### Localização

A configuração está localizada em: `/src/config/navigation.tsx`

### Como Funciona

1. **Definição de Rotas**: Cada item na configuração gera automaticamente uma rota no React Router
2. **Geração de Menu**: O componente Sidebar lê a configuração e gera o menu lateral
3. **Aplicação de Layout**: Todas as rotas configuradas recebem automaticamente o layout padrão
4. **Componentes Dinâmicos**: Cada rota pode renderizar qualquer componente React

### Vantagens

- **Centralização**: Toda a navegação é gerenciada em um local
- **Manutenibilidade**: Fácil adição/remoção de páginas
- **Consistência**: Layout automático em todas as páginas
- **Flexibilidade**: Suporte a componentes customizados e páginas em desenvolvimento
- **TypeScript**: Tipagem completa para maior segurança

### Exemplo de Uso

Para adicionar uma nova página:

```tsx
// 1. Importe o componente
import { MinhaNovaPage } from "@/pages/MinhaNovaPage";

// 2. Adicione ao menuGroups
{
    title: "Minha Página",
    href: "/minha-pagina",
    icon: IconeEscolhido,
    componente: MinhaNovaPage
}
```

A rota será criada automaticamente e o item aparecerá no menu lateral.

## PageHeader

Componente de cabeçalho padronizado para páginas.

### Propriedades

| Propriedade   | Tipo        | Obrigatório | Descrição           |
| ------------- | ----------- | ----------- | ------------------- |
| `title`       | `string`    | ✅          | Título da página    |
| `description` | `string`    | ❌          | Descrição da página |
| `icon`        | `ReactNode` | ❌          | Ícone do cabeçalho  |
| `actions`     | `ReactNode` | ❌          | Botões de ação      |

### Exemplo de Uso

```tsx
import { PageHeader } from "@/components/common";
import { Shield, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

<PageHeader
  title="Dados"
  description="Gerencie dados e documentos"
  icon={<Shield className="h-8 w-8" />}
  actions={
    <Button>
      <Plus className="mr-2 h-4 w-4" />
      Novo Item
    </Button>
  }
/>;
```

## SearchBar

Barra de pesquisa reutilizável com filtros opcionais.

### Propriedades

| Propriedade      | Tipo                      | Obrigatório | Descrição                          |
| ---------------- | ------------------------- | ----------- | ---------------------------------- |
| `searchTerm`     | `string`                  | ✅          | Valor atual da pesquisa            |
| `onSearchChange` | `(value: string) => void` | ✅          | Função chamada quando o valor muda |
| `placeholder`    | `string`                  | ❌          | Texto placeholder do input         |
| `showFilters`    | `boolean`                 | ❌          | Se deve mostrar a barra de filtros |
| `filters`        | `ReactNode`               | ❌          | Componentes de filtro adicionais   |

### Exemplo de Uso

```tsx
import { SearchBar } from "@/components/common";
import { useState } from "react";

const [searchTerm, setSearchTerm] = useState("");
const [showFilters, setShowFilters] = useState(true);

<SearchBar
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
  placeholder="Buscar itens..."
  showFilters={showFilters}
  filters={<div className="flex gap-2">{/* Filtros adicionais */}</div>}
/>;
```

## StatCard

Cartão de estatística com ícone, valor e descrição.

### Propriedades

| Propriedade   | Tipo                          | Obrigatório | Descrição           |
| ------------- | ----------------------------- | ----------- | ------------------- |
| `title`       | `string`                      | ✅          | Título do cartão    |
| `value`       | `string`                      | ✅          | Valor principal     |
| `description` | `string`                      | ❌          | Descrição adicional |
| `icon`        | `ReactNode`                   | ❌          | Ícone do cartão     |
| `trend`       | `'up' \| 'down' \| 'neutral'` | ❌          | Tendência dos dados |
| `trendValue`  | `string`                      | ❌          | Valor da tendência  |

### Exemplo de Uso

```tsx
import { StatCard } from "@/components/common";
import { FileText } from "lucide-react";

<StatCard
  title="Total de Itens"
  value="156"
  description="Itens ativos"
  icon={<FileText className="h-4 w-4" />}
  trend="up"
  trendValue="+12%"
/>;
```

## StatusBadge

Badge de status com cores automáticas baseadas no status.

### Propriedades

| Propriedade | Tipo                                                     | Obrigatório | Descrição            |
| ----------- | -------------------------------------------------------- | ----------- | -------------------- |
| `status`    | `string`                                                 | ✅          | Status a ser exibido |
| `variant`   | `'default' \| 'secondary' \| 'destructive' \| 'outline'` | ❌          | Variante visual      |

### Exemplo de Uso

```tsx
import { StatusBadge } from '@/components/common';

<StatusBadge status="Ativo" />
<StatusBadge status="Pendente" />
<StatusBadge status="Cancelado" />
```

### Cores Automáticas

O componente aplica cores automaticamente baseadas no status:

- **Verde**: Ativo, Aprovado, Concluído, Pago
- **Amarelo**: Pendente, Em Análise, Vencendo
- **Azul**: Em Andamento, Processando
- **Vermelho**: Cancelado, Rejeitado, Vencido, Erro
- **Cinza**: Inativo, Rascunho (padrão)

## ActionButtons

Botões de ação configuráveis para tabelas e listas.

### Propriedades

| Propriedade         | Tipo                   | Obrigatório | Descrição                                  |
| ------------------- | ---------------------- | ----------- | ------------------------------------------ |
| `actions`           | `ActionButtonConfig[]` | ✅          | Array de configurações de ação             |
| `size`              | `'sm' \| 'md' \| 'lg'` | ❌          | Tamanho dos botões                         |
| `showAsDropdown`    | `boolean`              | ❌          | Se deve mostrar como dropdown              |
| `maxVisibleActions` | `number`               | ❌          | Máximo de ações visíveis antes do dropdown |

### ActionButtonConfig

| Propriedade | Tipo                                                     | Obrigatório | Descrição                    |
| ----------- | -------------------------------------------------------- | ----------- | ---------------------------- |
| `type`      | `'view' \| 'edit' \| 'delete' \| 'download' \| 'custom'` | ✅          | Tipo da ação                 |
| `onClick`   | `() => void`                                             | ✅          | Função executada no clique   |
| `label`     | `string`                                                 | ❌          | Label customizado            |
| `icon`      | `ReactNode`                                              | ❌          | Ícone customizado            |
| `disabled`  | `boolean`                                                | ❌          | Se o botão está desabilitado |

### Exemplo de Uso

```tsx
import { ActionButtons } from "@/components/common";

<ActionButtons
  actions={[
    { type: "view", onClick: () => console.log("Ver") },
    { type: "edit", onClick: () => console.log("Editar") },
    { type: "delete", onClick: () => console.log("Excluir") },
    {
      type: "custom",
      onClick: () => console.log("Ação customizada"),
      label: "Aprovar",
      icon: <Check className="h-4 w-4" />,
    },
  ]}
  maxVisibleActions={2}
/>;
```

## DataTable

Tabela de dados avançada baseada no TanStack Table com funcionalidades de ordenação, filtragem, busca global e paginação.

### Propriedades

| Propriedade         | Tipo               | Obrigatório | Descrição                         |
| ------------------- | ------------------ | ----------- | --------------------------------- |
| `data`              | `T[]`              | ✅          | Array de dados                    |
| `columns`           | `ColumnDef<T>[]`   | ✅          | Definições das colunas            |
| `className`         | `string`           | ❌          | Classes CSS adicionais            |
| `emptyMessage`      | `string`           | ❌          | Mensagem quando não há dados      |
| `loading`           | `boolean`          | ❌          | Estado de carregamento            |
| `onRowClick`        | `(row: T) => void` | ❌          | Função chamada no clique da linha |
| `searchable`        | `boolean`          | ❌          | Habilita busca global             |
| `searchPlaceholder` | `string`           | ❌          | Placeholder da busca              |
| `paginated`         | `boolean`          | ❌          | Habilita paginação                |
| `pageSize`          | `number`           | ❌          | Tamanho inicial da página         |
| `title`             | `string`           | ❌          | Título da tabela                  |
| `showHeader`        | `boolean`          | ❌          | Mostra cabeçalho com título/busca |

### ColumnDef

| Propriedade  | Tipo                    | Obrigatório | Descrição                                 |
| ------------ | ----------------------- | ----------- | ----------------------------------------- |
| `key`        | `string`                | ✅          | Chave da propriedade no objeto            |
| `header`     | `string`                | ✅          | Título da coluna                          |
| `cell`       | `(row: T) => ReactNode` | ❌          | Função para renderizar célula customizada |
| `sortable`   | `boolean`               | ❌          | Habilita ordenação (padrão: true)         |
| `filterable` | `boolean`               | ❌          | Habilita filtragem (padrão: true)         |
| `width`      | `string`                | ❌          | Largura da coluna                         |
| `className`  | `string`                | ❌          | Classes CSS da coluna                     |

### Funcionalidades

- **🔍 Busca Global**: Pesquisa em todas as colunas simultaneamente
- **📊 Ordenação**: Clique nos cabeçalhos para ordenar (crescente/decrescente)
- **📄 Paginação**: Navegação por páginas com controle de itens por página
- **🎯 Filtragem**: Filtragem individual por coluna (quando habilitada)
- **📱 Responsivo**: Interface adaptável para diferentes tamanhos de tela
- **⚡ Performance**: Otimizado com TanStack Table para grandes datasets

### Exemplos de Uso

#### Tabela Básica

```tsx
import { DataTable } from "@/components/common";

<DataTable
  data={items}
  columns={[
    { key: "id", header: "ID" },
    { key: "name", header: "Nome" },
    { key: "value", header: "Valor" },
  ]}
/>;
```

#### Tabela com Busca e Paginação

```tsx
<DataTable
  data={items}
  columns={[
    { key: "id", header: "ID", sortable: false },
    { key: "name", header: "Nome" },
    {
      key: "status",
      header: "Status",
      cell: (item) => <StatusBadge status={item.status} />,
    },
    { key: "value", header: "Valor", width: "120px" },
  ]}
  searchable
  searchPlaceholder="Buscar itens..."
  paginated
  pageSize={20}
  title="Lista de Itens"
  emptyMessage="Nenhum item encontrado"
/>
```

#### Tabela Completa com Ações

```tsx
import { DataTable } from '@/components/common';
import { StatusBadge, ActionButtons } from '@/components/common';

interface Item {
  id: string;
  name: string;
  status: string;
  value: string;
}

const items: Item[] = [...];[...];

<DataTable
  data={items}
  columns={[
    {
      key: 'id',
      header: 'ID',
      sortable: false,
      width: '80px'
    },
    {
      key: 'name',
      header: 'Nome do Documento',
      className: 'font-medium'
    },
    {
      key: 'status',
      header: 'Status',
      cell: (item) => <StatusBadge status={item.status} />,
      width: '120px'
    },
    {
      key: 'value',
      header: 'Valor',
      cell: (item) => (
        <span className="font-mono">{item.value}</span>
      ),
      width: '140px'
    },
    {
      key: 'date',
      header: 'Data',
      width: '100px'
    },
    {
      key: 'actions',
      header: 'Ações',
      sortable: false,
      filterable: false,
      cell: (item) => (
        <ActionButtons
          actions={[
            { type: 'view', onClick: () => viewItem(item.id) },
            { type: 'edit', onClick: () => editItem(item.id) },
            { type: 'delete', onClick: () => deleteItem(item.id) }
          ]}
          maxVisibleActions={2}
        />
      ),
      width: '120px'
    }
  ]}
  searchable
  searchPlaceholder="Buscar por nome, status..."
  paginated
  pageSize={15}
  title="Gestão de Itens"
  onRowClick={(item) => navigateToItem(item.id)}
  emptyMessage="Nenhum item encontrado"
  className="shadow-sm"
/>
```

## CardView

Componente de visualização em cards padronizado que oferece uma interface consistente para exibir dados em formato de cartões com busca integrada, ações e layout responsivo.

### Propriedades

| Propriedade         | Tipo                      | Obrigatório | Descrição                                                                    |
| ------------------- | ------------------------- | ----------- | ---------------------------------------------------------------------------- |
| `title`             | `string`                  | ✅          | Título da seção de cards                                                     |
| `items`             | `CardItem[]`              | ✅          | Array de itens para exibir                                                   |
| `searchTerm`        | `string`                  | ✅          | Termo de busca atual                                                         |
| `onSearchChange`    | `(value: string) => void` | ✅          | Função chamada quando a busca muda                                           |
| `searchPlaceholder` | `string`                  | ❌          | Placeholder do campo de busca                                                |
| `emptyMessage`      | `string`                  | ❌          | Mensagem quando não há itens                                                 |
| `emptyDescription`  | `string`                  | ❌          | Descrição adicional para estado vazio                                        |
| `emptyIcon`         | `ReactNode`               | ❌          | Ícone para estado vazio                                                      |
| `className`         | `string`                  | ❌          | Classes CSS adicionais                                                       |
| `useGridLayout`     | `boolean`                 | ❌          | Permite dividir 2 fileds por linha                                           |
| `firstFullWidth`    | `boolean`                 | ❌          | Auxiliar do useGridLayout para deixar o primeiro field ocupando toda a linha |

### CardItem

| Propriedade   | Tipo                                                          | Obrigatório | Descrição                     |
| ------------- | ------------------------------------------------------------- | ----------- | ----------------------------- |
| `id`          | `string`                                                      | ✅          | Identificador único do item   |
| `title`       | `string`                                                      | ✅          | Título principal do card      |
| `subtitle`    | `string`                                                      | ❌          | Subtítulo do card             |
| `icon`        | `ReactNode`                                                   | ✅          | Ícone principal do card       |
| `fields`      | `CardField[]`                                                 | ✅          | Array de campos de informação |
| `value`       | `{ amount: string; icon: ReactNode; className?: string }`     | ❌          | Valor destacado (ex: preço)   |
| `status`      | `string`                                                      | ❌          | Status para badge             |
| `actions`     | `CardAction[]`                                                | ✅          | Array de ações disponíveis    |
| `description` | `string`                                                      | ❌          | Descrição adicional           |
| `badges`      | `Array<{ content: string \| ReactNode; className?: string }>` | ❌          | Badges adicionais             |

### CardField

| Propriedade | Tipo                  | Obrigatório | Descrição              |
| ----------- | --------------------- | ----------- | ---------------------- |
| `icon`      | `ReactNode`           | ✅          | Ícone do campo         |
| `label`     | `string`              | ✅          | Label do campo         |
| `value`     | `string \| ReactNode` | ✅          | Valor do campo         |
| `className` | `string`              | ❌          | Classes CSS adicionais |

### CardAction

| Propriedade | Tipo                         | Obrigatório | Descrição                  |
| ----------- | ---------------------------- | ----------- | -------------------------- |
| `label`     | `string`                     | ✅          | Label da ação              |
| `onClick`   | `() => void`                 | ✅          | Função executada no clique |
| `variant`   | `'default' \| 'destructive'` | ❌          | Variante visual da ação    |

### Funcionalidades

- **🔍 Busca Integrada**: Campo de busca no cabeçalho que filtra os itens
- **📱 Layout Responsivo**: Grid adaptável (1 coluna em mobile, 2 em tablet, 3 em desktop)
- **🎯 Ações Contextuais**: Menu dropdown com ações específicas para cada item
- **🏷️ Status Visual**: Badges de status com cores automáticas
- **💰 Valor Destacado**: Seção especial para exibir valores monetários
- **📋 Campos Organizados**: Exibição estruturada de informações com ícones
- **🚫 Estado Vazio**: Mensagem personalizada quando não há itens

### Exemplo de Uso

#### Uso Básico

```tsx
import { CardView } from "@/components/common";
import { useState } from "react";
import { FileText, Building2, Calendar, DollarSign } from "lucide-react";

const [searchTerm, setSearchTerm] = useState("");

const items = [
  {
    id: "CTR-001",
    title: "Documento de Serviços",
    subtitle: "DOC-001",
    icon: <FileText className="h-4 w-4 text-primary" />,
    fields: [
      {
        icon: <Building2 className="h-4 w-4 text-muted-foreground" />,
        label: "Cliente",
        value: "Empresa ABC Ltda",
      },
      {
        icon: <Calendar className="h-4 w-4 text-muted-foreground" />,
        label: "Vencimento",
        value: "15/12/2024",
      },
    ],
    value: {
      amount: "R$ 150.000,00",
      icon: <DollarSign className="h-4 w-4 text-green-600" />,
    },
    status: "Ativo",
    actions: [
      {
        label: "Visualizar",
        onClick: () => console.log("Visualizar CTR-001"),
      },
      {
        label: "Editar",
        onClick: () => console.log("Editar CTR-001"),
      },
    ],
  },
];

<CardView
  title="Documentos"
  items={items}
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
  searchPlaceholder="Buscar documentos..."
  emptyMessage="Nenhum documento encontrado"
/>;
```

#### Uso Avançado com Conversão de Dados

```tsx
import { CardView, type CardItem } from "@/components/common";
import { CreditCard, Building2, Calendar, Phone, Mail } from "lucide-react";

// Função para converter dados para o formato CardView
const convertToCardItems = (payments: Payment[]): CardItem[] => {
  return payments.map((payment) => ({
    id: payment.id,
    title: payment.document,
    subtitle: payment.id,
    icon: <CreditCard className="h-4 w-4 text-primary" />,
    fields: [
      {
        icon: <Building2 className="h-4 w-4 text-muted-foreground" />,
        label: "Cliente",
        value: payment.client,
      },
      {
        icon: <Calendar className="h-4 w-4 text-muted-foreground" />,
        label: "Vencimento",
        value: payment.dueDate,
      },
    ],
    value: {
      amount: payment.value,
      icon: <DollarSign className="h-4 w-4 text-green-600" />,
    },
    status: payment.status,
    actions: [
      {
        label: "Visualizar",
        onClick: () => viewPayment(payment.id),
      },
      {
        label: "Download",
        onClick: () => downloadPayment(payment.id),
      },
    ],
  }));
};

<CardView
  title="Pagamentos"
  items={convertToCardItems(filteredPayments)}
  searchTerm={searchTerm}
  onSearchChange={setSearchTerm}
  searchPlaceholder="Buscar por ID, documento, cliente..."
  emptyMessage="Nenhum pagamento encontrado"
/>;
```

## CardGrid

Grid de cartões para visualização alternativa de dados.

### Propriedades

| Propriedade    | Tipo                     | Obrigatório | Descrição                              |
| -------------- | ------------------------ | ----------- | -------------------------------------- |
| `data`         | `T[]`                    | ✅          | Array de dados                         |
| `renderCard`   | `(item: T) => ReactNode` | ✅          | Função para renderizar cada cartão     |
| `columns`      | `number`                 | ❌          | Número de colunas (padrão: responsivo) |
| `gap`          | `number`                 | ❌          | Espaçamento entre cartões              |
| `emptyMessage` | `string`                 | ❌          | Mensagem quando não há dados           |

### Exemplo de Uso

```tsx
import { CardGrid } from "@/components/common";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/common";

<CardGrid
  data={items}
  renderCard={(item) => (
    <Card key={item.id}>
      <CardHeader>
        <CardTitle>{item.name}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <StatusBadge status={item.status} />
          <p className="text-sm text-muted-foreground">{item.value}</p>
        </div>
      </CardContent>
    </Card>
  )}
  emptyMessage="Nenhum item encontrado"
/>;
```

## FormField

Campo de formulário padronizado com label e validação.

### Propriedades

| Propriedade   | Tipo                                                                    | Obrigatório | Descrição                 |
| ------------- | ----------------------------------------------------------------------- | ----------- | ------------------------- |
| `label`       | `string`                                                                | ✅          | Label do campo            |
| `name`        | `string`                                                                | ✅          | Nome do campo             |
| `type`        | `'text' \| 'email' \| 'password' \| 'number' \| 'textarea' \| 'select'` | ❌          | Tipo do input             |
| `placeholder` | `string`                                                                | ❌          | Placeholder do input      |
| `required`    | `boolean`                                                               | ❌          | Se o campo é obrigatório  |
| `error`       | `string`                                                                | ❌          | Mensagem de erro          |
| `value`       | `string`                                                                | ❌          | Valor do campo            |
| `onChange`    | `(value: string) => void`                                               | ❌          | Função chamada na mudança |
| `options`     | `{ value: string; label: string }[]`                                    | ❌          | Opções para select        |

### Exemplo de Uso

```tsx
import { FormField } from "@/components/common";
import { useState } from "react";

const [formData, setFormData] = useState({
  name: "",
  email: "",
  status: "",
});

<div className="space-y-4">
  <FormField
    label="Nome"
    name="name"
    value={formData.name}
    onChange={(value) => setFormData((prev) => ({ ...prev, name: value }))}
    required
  />

  <FormField
    label="Email"
    name="email"
    type="email"
    value={formData.email}
    onChange={(value) => setFormData((prev) => ({ ...prev, email: value }))}
    required
  />

  <FormField
    label="Status"
    name="status"
    type="select"
    value={formData.status}
    onChange={(value) => setFormData((prev) => ({ ...prev, status: value }))}
    options={[
      { value: "ativo", label: "Ativo" },
      { value: "inativo", label: "Inativo" },
    ]}
  />
</div>;
```

## ThemeToggle

Componente para alternar entre os temas claro e escuro da aplicação. Utiliza o contexto de tema para gerenciar o estado global do tema.

### Propriedades

Este componente não recebe propriedades externas, pois utiliza o hook `useTheme` para gerenciar o estado do tema.

### Funcionalidades

- **🌙 Alternância de Tema**: Alterna entre tema claro e escuro
- **🎨 Ícones Dinâmicos**: Exibe ícone de lua para tema escuro e sol para tema claro
- **⚡ Estado Global**: Utiliza contexto para manter o tema em toda a aplicação
- **🎯 Acessibilidade**: Botão com aria-label apropriado

### Exemplo de Uso

```tsx
import { ThemeToggle } from "@/components/common";

// Uso simples - o componente gerencia o estado internamente
<ThemeToggle />;
```

### Integração com Provider

O componente deve ser usado dentro de um ThemeProvider:

```tsx
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/common";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div className="app">
        <header>
          <ThemeToggle />
        </header>
        {/* resto da aplicação */}
      </div>
    </ThemeProvider>
  );
}
```

## ListPage

Componente de layout padronizado para páginas de listagem que combina cabeçalho, estatísticas, busca e visualização em tabela ou cards.

### Funcionalidades

- **Layout padronizado**: Estrutura consistente para páginas de listagem
- **Estatísticas integradas**: Cards de estatísticas configuráveis
- **Alternância de visualização**: Suporte a modo tabela e cards
- **Busca integrada**: Sistema de busca unificado
- **Configuração flexível**: Altamente customizável via props
- **TypeScript**: Tipagem completa com generics
- **Responsivo**: Layout adaptável a diferentes tamanhos de tela

### Propriedades

```tsx
interface ListPageProps<T> {
  // Configuração da página
  title: string; // Título da página
  description: string; // Descrição da página
  icon: ReactNode; // Ícone do cabeçalho

  // Dados
  data: T[]; // Dados originais
  filteredData: T[]; // Dados filtrados

  // Estatísticas
  statsCards: StatCardData[]; // Configuração dos cards de estatística

  // Configuração da tabela
  columns: ColumnDef<T>[]; // Definição das colunas

  // Configuração dos cards
  convertToCardItems: (data: T[]) => CardItem[]; // Função de conversão para cards

  // Busca e filtros
  searchTerm: string; // Termo de busca atual
  onSearchChange: (value: string) => void; // Callback de mudança de busca
  searchPlaceholder?: string; // Placeholder do campo de busca

  // Modo de visualização
  viewMode: "table" | "cards"; // Modo atual de visualização
  onViewModeChange: (mode: "table" | "cards") => void; // Callback de mudança de modo

  // Ações
  headerActions?: ReactNode; // Ações do cabeçalho

  // Configurações específicas da tabela
  onRowClick?: (item: T) => void; // Callback de clique na linha
  tableTitle?: string; // Título da tabela
  pageSize?: number; // Tamanho da página (padrão: 10)

  // Configurações específicas dos cards
  cardsTitle?: string; // Título da visualização em cards
  emptyStateTitle?: string; // Título do estado vazio
  emptyStateDescription?: string; // Descrição do estado vazio
  emptyStateIcon?: ReactNode; // Ícone do estado vazio
  emptyStateAction?: ReactNode; // Ação do estado vazio

  // Configurações opcionais
  showFilters?: boolean; // Mostrar filtros (padrão: true)
  onToggleFilters?: () => void; // Callback de alternância de filtros
  className?: string; // Classes CSS adicionais
  useGridLayout?: boolean; // Prop a ser repassada para os CardViews
  firstFullWidth?: boolean; // Prop a ser repassada para os CardViews
}

interface StatCardData {
  title: string; // Título do card
  value: string | number; // Valor a ser exibido
  description?: string; // Descrição opcional
  icon: ReactNode; // Ícone do card
  valueClassName?: string; // Classes CSS para o valor
}
```

### Exemplo de Uso Básico

```tsx
import {
  ListPage,
  type StatCardData,
  type ColumnDef,
} from "@/components/common";
import { useState } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  status: string;
}

function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");

  const products: Product[] = []; // seus dados
  const filteredProducts = products.filter(/* lógica de filtro */);

  const statsCards: StatCardData[] = [
    {
      title: "Total de Produtos",
      value: products.length,
      description: "Produtos cadastrados",
      icon: <Package className="h-4 w-4" />,
    },
  ];

  const columns: ColumnDef<Product>[] = [
    {
      key: "name",
      header: "Nome",
      sortable: true,
    },
    {
      key: "price",
      header: "Preço",
      cell: (product) => `R$ ${product.price.toFixed(2)}`,
    },
  ];

  const convertToCardItems = (products: Product[]) => {
    return products.map((product) => ({
      id: product.id,
      title: product.name,
      subtitle: product.category,
      fields: [
        {
          label: "Preço",
          value: `R$ ${product.price.toFixed(2)}`,
        },
      ],
      status: product.status,
    }));
  };

  return (
    <ListPage
      title="Produtos"
      description="Gerencie todos os produtos"
      icon={<Package className="h-5 w-5" />}
      data={products}
      filteredData={filteredProducts}
      statsCards={statsCards}
      columns={columns}
      convertToCardItems={convertToCardItems}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      viewMode={viewMode}
      onViewModeChange={setViewMode}
    />
  );
}
```

### Exemplo Avançado com Todas as Configurações

```tsx
function AdvancedListPage() {
  const [showFilters, setShowFilters] = useState(true);

  const headerActions = (
    <div className="flex gap-2">
      <Button variant="outline">Exportar</Button>
      <Button>
        <Plus className="h-4 w-4 mr-2" />
        Novo Item
      </Button>
    </div>
  );

  return (
    <ListPage
      title="Lista Avançada"
      description="Exemplo com todas as configurações"
      icon={<Settings className="h-5 w-5" />}
      data={data}
      filteredData={filteredData}
      statsCards={statsCards}
      columns={columns}
      convertToCardItems={convertToCardItems}
      searchTerm={searchTerm}
      onSearchChange={setSearchTerm}
      searchPlaceholder="Buscar itens..."
      viewMode={viewMode}
      onViewModeChange={setViewMode}
      headerActions={headerActions}
      onRowClick={(item) => navigate(`/items/${item.id}`)}
      tableTitle="Tabela de Itens"
      pageSize={20}
      cardsTitle="Itens em Cards"
      emptyStateTitle="Nenhum item encontrado"
      emptyStateDescription="Tente ajustar os filtros de busca"
      emptyStateIcon={<Search className="h-8 w-8" />}
      showFilters={showFilters}
      onToggleFilters={() => setShowFilters(!showFilters)}
      className="custom-list-page"
    />
  );
}
```

### Integração com Roteamento

```tsx
import { useNavigate } from "react-router-dom";

function ItemsPage() {
  const navigate = useNavigate();

  const headerActions = (
    <Button onClick={() => navigate("/items/new")}>
      <Plus className="h-4 w-4 mr-2" />
      Novo Item
    </Button>
  );

  return (
    <ListPage
      // ... outras props
      headerActions={headerActions}
      onRowClick={(item) => navigate(`/items/${item.id}`)}
      convertToCardItems={(items) =>
        items.map((item) => ({
          // ... configuração do card
          actions: [
            {
              label: "Editar",
              onClick: () => navigate(`/items/edit/${item.id}`),
            },
          ],
        }))
      }
    />
  );
}
```

## Estrutura de Arquivos

```
src/components/
├── common/
│   ├── index.ts          # Exportações dos componentes
│   ├── PageHeader.tsx    # Componente de cabeçalho
│   ├── SearchBar.tsx     # Barra de pesquisa
│   ├── StatCard.tsx      # Cartão de estatística
│   ├── StatusBadge.tsx   # Badge de status
│   ├── ActionButtons.tsx # Botões de ação
│   ├── DataTable.tsx     # Tabela de dados
│   ├── CardView.tsx      # Visualização em cards
│   ├── CardGrid.tsx      # Grid de cartões
│   ├── FormField.tsx     # Campo de formulário
│   ├── ThemeToggle.tsx   # Alternador de tema
│   └── ListPage.tsx      # Layout padronizado para páginas de listagem
├── ui/                   # Componentes base do shadcn/ui
└── Layout/               # Componentes de layout
```

## Importação

Todos os componentes podem ser importados do índice comum:

```tsx
import {
  PageHeader,
  SearchBar,
  StatCard,
  StatusBadge,
  ActionButtons,
  DataTable,
  CardView,
  CardGrid,
  FormField,
  ThemeToggle,
  ListPage,
} from "@/components/common";
```

## NavigationCard

Componente de card de navegação reutilizável para criar links estilizados com ícones e descrições.

### Propriedades

| Propriedade      | Tipo         | Obrigatório | Descrição                              |
| ---------------- | ------------ | ----------- | -------------------------------------- |
| `title`          | `string`     | ✅          | Título do card                         |
| `description`    | `string`     | ✅          | Descrição do card                      |
| `icon`           | `LucideIcon` | ✅          | Ícone do Lucide React                  |
| `buttonText`     | `string`     | ✅          | Texto do botão                         |
| `href`           | `string`     | ✅          | URL de destino                         |
| `className`      | `string`     | ❌          | Classes CSS adicionais                 |
| `useGridLayout`  | `boolean`    | ❌          | Prop a ser repassada para os CardViews |
| `firstFullWidth` | `boolean`    | ❌          | Prop a ser repassada para os CardViews |

### Exemplo de Uso

```tsx
import { NavigationCard } from "@/components/common";
import { LayoutDashboard } from "lucide-react";

<NavigationCard
  title="Dashboard"
  description="Visão geral do sistema e estatísticas principais"
  icon={LayoutDashboard}
  buttonText="Acessar Dashboard"
  href="/dashboard"
/>;
```

## UnderConstruction

Componente para páginas em desenvolvimento, com suporte a progresso de features e informações customizáveis.

### Propriedades

| Propriedade        | Tipo                | Obrigatório | Descrição                                               |
| ------------------ | ------------------- | ----------- | ------------------------------------------------------- |
| `title`            | `string`            | ❌          | Título da página (padrão: "Recurso em Desenvolvimento") |
| `description`      | `string`            | ❌          | Descrição da página                                     |
| `icon`             | `LucideIcon`        | ❌          | Ícone (padrão: Construction)                            |
| `iconColor`        | `string`            | ❌          | Cor do ícone (padrão: "text-orange-600")                |
| `estimatedDate`    | `string`            | ❌          | Data estimada (padrão: "Q2 2024")                       |
| `teamSize`         | `number`            | ❌          | Tamanho da equipe (padrão: 5)                           |
| `features`         | `FeatureProgress[]` | ❌          | Lista de features em desenvolvimento                    |
| `showBackButton`   | `boolean`           | ❌          | Mostrar botão voltar (padrão: true)                     |
| `showHomeButton`   | `boolean`           | ❌          | Mostrar botão home (padrão: true)                       |
| `customMessage`    | `string`            | ❌          | Mensagem personalizada                                  |
| `customSubMessage` | `string`            | ❌          | Sub-mensagem personalizada                              |
| `className`        | `string`            | ❌          | Classes CSS adicionais                                  |

### Interface FeatureProgress

| Propriedade   | Tipo     | Descrição                                                        |
| ------------- | -------- | ---------------------------------------------------------------- |
| `name`        | `string` | Nome da feature                                                  |
| `progress`    | `number` | Progresso (0-100)                                                |
| `status`      | `string` | Status ("Em andamento", "Planejado", "Quase pronto", "Iniciado") |
| `description` | `string` | Descrição da feature                                             |

### Exemplo de Uso

```tsx
import { UnderConstruction, FeatureProgress } from "@/components/common";
import { Wrench } from "lucide-react";

const features: FeatureProgress[] = [
  {
    name: "Interface Aprimorada",
    progress: 75,
    status: "Em andamento",
    description: "Melhorias na experiência do usuário",
  },
];

<UnderConstruction
  title="Nova Funcionalidade"
  description="Esta funcionalidade está sendo desenvolvida"
  icon={Wrench}
  iconColor="text-blue-600"
  estimatedDate="Q3 2024"
  teamSize={3}
  features={features}
/>;
```

## Layout

Componente principal de layout que fornece a estrutura base da aplicação.

### Propriedades

| Propriedade | Tipo        | Obrigatório | Descrição                                   |
| ----------- | ----------- | ----------- | ------------------------------------------- |
| `children`  | `ReactNode` | ✅          | Conteúdo a ser renderizado dentro do layout |

### Exemplo de Uso

```tsx
import { Layout } from "@/components/Layout";

<Layout>
  <div>Conteúdo da página</div>
</Layout>;
```

## Header

Componente de cabeçalho da aplicação que inclui o título do sistema e controles de tema.

### Propriedades

Este componente não aceita propriedades customizadas.

### Exemplo de Uso

```tsx
import { Header } from "@/components/Layout";

<Header />;
```

## Sidebar

Componente de barra lateral de navegação que exibe o menu principal da aplicação.

### Propriedades

Este componente não aceita propriedades customizadas. A navegação é baseada nos grupos de menu definidos internamente.

### Funcionalidades

- **Navegação dinâmica**: Menu baseado em grupos configuráveis
- **Estado ativo**: Destaque automático da página atual
- **Expansão/Colapso**: Suporte a sidebar expansível
- **Logo e versão**: Exibição da marca e versão da aplicação

### Exemplo de Uso

```tsx
import { AppSidebar } from "@/components/Layout";

<AppSidebar />;
```

### Estrutura do Menu

O menu é organizado em grupos definidos no arquivo de configuração `/src/config/navigation.tsx`. Cada item do menu possui as seguintes propriedades:

#### Interface MenuItemType

```tsx
interface MenuItemType {
  title: string; // Título exibido no menu
  href: string; // URL de navegação
  icon: LucideIcon; // Ícone do Lucide React
  componente: React.ComponentType | string; // Componente a ser renderizado
  hideMenu?: boolean; // Opcional: oculta o item do menu
}
```

#### Exemplo de Configuração

```tsx
import { UnderConstruction } from "@/components/common";
import { LayoutDashboard, LucideIcon } from "lucide-react";

export const menuGroups: MenuGroupListType = [
  {
    label: "Visão Geral",
    items: [
      {
        title: "Painel",
        href: "/dashboard",
        icon: LayoutDashboard,
        componente: () => (
          <UnderConstruction
            title="Painel"
            features={[
              {
                name: "Painel",
                progress: 70,
                status: "em andamento",
                description:
                  "O painel está em andamento e terá todas as funcionalidades disponíveis em breve.",
              },
            ]}
          />
        ),
      },
    ],
  },
];
```

#### Funcionalidades da Configuração

- **Rotas Dinâmicas**: As rotas são geradas automaticamente a partir da configuração
- **Componentes Flexíveis**: Cada item pode renderizar qualquer componente React
- **Menu Condicional**: Use `hideMenu: true` para ocultar itens do menu lateral
- **Integração com UnderConstruction**: Facilita o uso do componente para páginas em desenvolvimento

#### Exemplo: Página Inicial Customizada

Para substituir a página inicial padrão (Index.tsx) por um componente customizado sem exibir no menu:

```tsx
export const menuGroups: MenuGroupListType = [
  {
    label: "Sistema",
    items: [
      {
        title: "Dashboard Principal", // Título não será exibido no menu
        href: "/",
        icon: Home,
        componente: MeuDashboardCustomizado,
        hideMenu: true, // Oculta do menu lateral
      },
      {
        title: "Relatórios",
        href: "/relatorios",
        icon: FileText,
        componente: RelatoriosPage,
      },
    ],
  },
];
```

**Resultado:**

- A URL `/` renderizará `MeuDashboardCustomizado` em vez do `Index.tsx`
- O item não aparecerá no menu lateral devido ao `hideMenu: true`
- Outras rotas funcionam normalmente e aparecem no menu

## Contribuição

Ao criar novos componentes comuns:

1. **Reutilização**: Certifique-se de que o componente será usado em pelo menos 2 lugares
2. **Flexibilidade**: Torne o componente configurável através de props
3. **Consistência**: Siga os padrões visuais e de código existentes
4. **Documentação**: Adicione exemplos e documentação das propriedades
5. **Testes**: Considere adicionar testes para componentes complexos

## Padrões de Design

- **Cores**: Utilize as cores do tema definidas no Tailwind
- **Espaçamento**: Use classes de espaçamento consistentes (gap-2, gap-4, gap-6)
- **Tipografia**: Mantenha hierarquia clara com text-sm, text-base, text-lg
- **Interação**: Forneça feedback visual para estados hover, focus e disabled
- **Responsividade**: Garanta que os componentes funcionem em diferentes tamanhos de tela
