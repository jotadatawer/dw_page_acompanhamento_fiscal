# ActionButtons

Componente flexível para renderizar botões de ação com ícones predefinidos ou personalizados. Suporta exibição como botões individuais ou em dropdown menu.

## Características

- ✅ Ícones predefinidos para ações comuns (view, edit, delete, etc.)
- ✅ Suporte a ícones personalizados
- ✅ Exibição como botões individuais ou dropdown
- ✅ Tooltips opcionais
- ✅ Variantes de estilo automáticas baseadas no tipo
- ✅ Controle de limite de botões visíveis
- ✅ Estados disabled

## Dependências

```bash
npm install lucide-react
```

### Componentes UI necessários (shadcn/ui):

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add tooltip
```

## Interface

```typescript
export interface ActionButtonConfig {
  type: 'view' | 'edit' | 'download' | 'delete' | 'approve' | 'reject' | 'email' | 'phone' | 'custom';
  label?: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  disabled?: boolean;
  tooltip?: string;
  size?: 'sm' | 'default' | 'lg' | 'icon';
}

interface ActionButtonsProps {
  actions: ActionButtonConfig[];
  size?: 'sm' | 'default' | 'lg';
  showAsDropdown?: boolean;
  maxVisibleActions?: number;
}
```

## Uso Básico

```tsx
import ActionButtons from '@/components/common/ActionButtons';

function ExampleComponent() {
  const actions = [
    {
      type: 'view' as const,
      onClick: () => console.log('Visualizar'),
      tooltip: 'Visualizar item'
    },
    {
      type: 'edit' as const,
      onClick: () => console.log('Editar'),
      tooltip: 'Editar item'
    },
    {
      type: 'delete' as const,
      onClick: () => console.log('Deletar'),
      tooltip: 'Deletar item'
    }
  ];

  return (
    <ActionButtons 
      actions={actions}
      size="sm"
    />
  );
}
```

## Exemplos Avançados

### Com Dropdown Automático

```tsx
function DropdownExample() {
  const manyActions = [
    { type: 'view' as const, onClick: () => {} },
    { type: 'edit' as const, onClick: () => {} },
    { type: 'download' as const, onClick: () => {} },
    { type: 'delete' as const, onClick: () => {} },
    { type: 'approve' as const, onClick: () => {} }
  ];

  return (
    <ActionButtons 
      actions={manyActions}
      maxVisibleActions={2} // Mostra 2 botões, resto no dropdown
    />
  );
}
```

### Forçar Dropdown

```tsx
function ForceDropdownExample() {
  const actions = [
    { type: 'view' as const, onClick: () => {} },
    { type: 'edit' as const, onClick: () => {} }
  ];

  return (
    <ActionButtons 
      actions={actions}
      showAsDropdown={true} // Força exibição como dropdown
    />
  );
}
```

### Ações Personalizadas

```tsx
import { Settings } from 'lucide-react';

function CustomActionsExample() {
  const actions = [
    {
      type: 'custom' as const,
      label: 'Configurar',
      icon: <Settings className="h-4 w-4" />,
      onClick: () => console.log('Configurar'),
      variant: 'secondary' as const,
      tooltip: 'Abrir configurações'
    },
    {
      type: 'delete' as const,
      label: 'Remover',
      onClick: () => console.log('Remover'),
      disabled: true // Botão desabilitado
    }
  ];

  return (
    <ActionButtons 
      actions={actions}
      size="default"
    />
  );
}
```

### Em Tabelas

```tsx
function TableActionsExample() {
  const getRowActions = (itemId: string) => [
    {
      type: 'view' as const,
      onClick: () => navigate(`/items/${itemId}`),
      tooltip: 'Ver detalhes'
    },
    {
      type: 'edit' as const,
      onClick: () => navigate(`/items/${itemId}/edit`),
      tooltip: 'Editar item'
    },
    {
      type: 'delete' as const,
      onClick: () => handleDelete(itemId),
      tooltip: 'Excluir item'
    }
  ];

  return (
    <table>
      <tbody>
        {items.map(item => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>
              <ActionButtons 
                actions={getRowActions(item.id)}
                size="sm"
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

## Tipos de Ação Predefinidos

| Tipo | Ícone | Variante Padrão | Descrição |
|------|-------|-----------------|-----------|
| `view` | Eye | outline | Visualizar |
| `edit` | Edit | outline | Editar |
| `download` | Download | outline | Download |
| `delete` | Trash2 | destructive | Deletar |
| `approve` | Check | default | Aprovar |
| `reject` | X | destructive | Rejeitar |
| `email` | Mail | outline | Email |
| `phone` | Phone | outline | Telefone |
| `custom` | - | outline | Personalizado |

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `actions` | `ActionButtonConfig[]` | - | Array de configurações dos botões |
| `size` | `'sm' \| 'default' \| 'lg'` | `'sm'` | Tamanho dos botões |
| `showAsDropdown` | `boolean` | `false` | Força exibição como dropdown |
| `maxVisibleActions` | `number` | `3` | Máximo de botões visíveis antes do dropdown |

## Comportamento

- **Dropdown Automático**: Quando há mais ações que `maxVisibleActions`, automaticamente exibe como dropdown
- **Tooltips**: Aparecem apenas quando a propriedade `tooltip` é fornecida
- **Variantes**: Tipos `delete` e `reject` usam variante `destructive` automaticamente
- **Ícones**: Cada tipo tem um ícone padrão, mas pode ser sobrescrito

## Notas

- O componente requer que o TooltipProvider esteja configurado no nível superior da aplicação
- Ícones personalizados devem ter as classes `h-4 w-4` para consistência
- O componente é otimizado para uso em tabelas e listas de dados