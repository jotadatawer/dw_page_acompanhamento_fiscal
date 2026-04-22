# UnderConstruction Component

O `UnderConstruction` é um componente React para exibir páginas ou recursos que estão em desenvolvimento. Ele fornece uma interface informativa e profissional para comunicar aos usuários sobre funcionalidades que ainda não estão disponíveis.

## Características

- **Design profissional**: Layout em cards com visual limpo e organizado
- **Informações detalhadas**: Título, descrição, previsão e tamanho da equipe
- **Progresso visual**: Barras de progresso para funcionalidades em desenvolvimento
- **Status coloridos**: Badges com cores baseadas no status das funcionalidades
- **Navegação integrada**: Botões para voltar e ir à página inicial
- **Customização completa**: Ícones, cores, mensagens e layout personalizáveis
- **Responsividade**: Layout adaptável para diferentes tamanhos de tela
- **Tipagem TypeScript**: Interfaces bem definidas para props e dados
- **Integração React Router**: Navegação automática entre páginas

## Dependências

```typescript
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Construction, Home, Clock, Users, Lightbulb, ArrowLeft, LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
```

## Interfaces

```typescript
export interface FeatureProgress {
  name: string;                     // Nome da funcionalidade
  progress: number;                 // Progresso de 0 a 100
  status: string;                   // Status atual da funcionalidade
  description: string;              // Descrição da funcionalidade
}

export interface UnderConstructionProps {
  title?: string;                   // Título da página
  description?: string;             // Descrição do recurso
  icon?: LucideIcon;               // Ícone personalizado
  iconColor?: string;              // Cor do ícone
  estimatedDate?: string;          // Data estimada de conclusão
  teamSize?: number;               // Tamanho da equipe
  features?: FeatureProgress[];    // Lista de funcionalidades
  showBackButton?: boolean;        // Exibir botão voltar
  showHomeButton?: boolean;        // Exibir botão página inicial
  customMessage?: string;          // Mensagem personalizada
  customSubMessage?: string;       // Sub-mensagem personalizada
  className?: string;              // Classes CSS adicionais
}
```

## Mapeamento de Status

### Cores dos Status
- **Em andamento**: Azul (`bg-blue-100 text-blue-800`)
- **Planejado**: Cinza neutro (`bg-muted text-muted-foreground`)
- **Quase pronto**: Verde (`bg-green-100 text-green-800`)
- **Iniciado**: Amarelo (`bg-yellow-100 text-yellow-800`)
- **Padrão**: Cinza neutro para status não mapeados

## Exemplos de Uso

### Uso Básico
```tsx
import UnderConstruction from '@/components/common/UnderConstruction';

function NewFeaturePage() {
  return (
    <UnderConstruction
      title="Nova Funcionalidade"
      description="Esta funcionalidade está sendo desenvolvida"
      estimatedDate="Dezembro 2024"
    />
  );
}
```

### Com Progresso de Funcionalidades
```tsx
function DashboardV2() {
  const features = [
    {
      name: "Gráficos Avançados",
      progress: 75,
      status: "Em andamento",
      description: "Implementação de gráficos interativos com D3.js"
    },
    {
      name: "Relatórios Personalizados",
      progress: 30,
      status: "Iniciado",
      description: "Sistema de criação de relatórios customizáveis"
    },
    {
      name: "Exportação PDF",
      progress: 90,
      status: "Quase pronto",
      description: "Funcionalidade de exportar dados em PDF"
    },
    {
      name: "Integração API",
      progress: 0,
      status: "Planejado",
      description: "Conexão com APIs externas de dados"
    }
  ];

  return (
    <UnderConstruction
      title="Dashboard 2.0"
      description="Nova versão do dashboard com recursos avançados"
      estimatedDate="Janeiro 2025"
      teamSize={3}
      features={features}
    />
  );
}
```

### Customização Completa
```tsx
import { Rocket } from "lucide-react";

function AIFeaturePage() {
  return (
    <UnderConstruction
      title="Inteligência Artificial"
      description="Recursos de IA para análise preditiva"
      icon={Rocket}
      iconColor="text-purple-600"
      estimatedDate="Março 2025"
      teamSize={5}
      customMessage="Estamos desenvolvendo recursos revolucionários de IA!"
      customSubMessage="Esta funcionalidade transformará como você analisa seus dados."
      className="bg-gradient-to-br from-purple-50 to-blue-50"
    />
  );
}
```

### Sem Botões de Navegação
```tsx
function EmbeddedConstruction() {
  return (
    <UnderConstruction
      title="Módulo em Desenvolvimento"
      description="Este módulo estará disponível em breve"
      showBackButton={false}
      showHomeButton={false}
      customMessage="Funcionalidade em desenvolvimento"
      customSubMessage="Acompanhe o progresso nas próximas atualizações"
    />
  );
}
```

### Para Aplicativo Mobile
```tsx
function MobileAppConstruction() {
  const mobileFeatures = [
    {
      name: "App iOS",
      progress: 60,
      status: "Em andamento",
      description: "Aplicativo nativo para iPhone e iPad"
    },
    {
      name: "App Android",
      progress: 45,
      status: "Em andamento",
      description: "Aplicativo nativo para dispositivos Android"
    },
    {
      name: "Sincronização",
      progress: 20,
      status: "Iniciado",
      description: "Sincronização de dados entre dispositivos"
    }
  ];

  return (
    <UnderConstruction
      title="Aplicativo Mobile"
      description="Acesse nossa plataforma no seu smartphone"
      estimatedDate="Abril 2025"
      teamSize={4}
      features={mobileFeatures}
      customMessage="Em breve você poderá acessar tudo pelo celular!"
      customSubMessage="Notificações push, modo offline e muito mais."
    />
  );
}
```

### Em Modal
```tsx
import { Dialog, DialogContent } from "@/components/ui/dialog";

function FeatureModal({ isOpen, onClose }: any) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <UnderConstruction
          title="Recurso Premium"
          description="Esta funcionalidade está disponível apenas no plano premium"
          showBackButton={false}
          showHomeButton={false}
          customMessage="Upgrade para acessar este recurso"
          customSubMessage="Entre em contato para mais informações sobre nossos planos"
          className="min-h-0"
        />
      </DialogContent>
    </Dialog>
  );
}
```

### Página de Manutenção
```tsx
import { Wrench } from "lucide-react";

function MaintenancePage() {
  return (
    <UnderConstruction
      title="Sistema em Manutenção"
      description="Estamos realizando melhorias no sistema"
      icon={Wrench}
      iconColor="text-orange-500"
      estimatedDate="2 horas"
      teamSize={2}
      showBackButton={false}
      customMessage="Voltaremos em breve com melhorias!"
      customSubMessage="Agradecemos sua paciência durante este período."
    />
  );
}
```

### Com Estados Condicionais
```tsx
function ConditionalConstruction({ isUnderConstruction, feature }: any) {
  if (!isUnderConstruction) {
    return <FeatureComponent feature={feature} />;
  }

  return (
    <UnderConstruction
      title={`${feature.name} em Desenvolvimento`}
      description={feature.description}
      estimatedDate={feature.estimatedDate}
      features={feature.subFeatures}
    />
  );
}
```

### Página de Erro 503
```tsx
import { AlertTriangle } from "lucide-react";

function ServiceUnavailable() {
  return (
    <UnderConstruction
      title="Serviço Temporariamente Indisponível"
      description="Estamos trabalhando para resolver este problema"
      icon={AlertTriangle}
      iconColor="text-red-600"
      estimatedDate="30 minutos"
      customMessage="Nossos engenheiros estão trabalhando na solução"
      customSubMessage="Tente novamente em alguns minutos"
    />
  );
}
```

## Props

| Prop | Tipo | Padrão | Descrição |
|------|------|--------|----------|
| `title` | `string` | `"Recurso em Desenvolvimento"` | Título principal |
| `description` | `string` | `"Este recurso está sendo desenvolvido..."` | Descrição do recurso |
| `icon` | `LucideIcon` | `Construction` | Ícone do cabeçalho |
| `iconColor` | `string` | `"text-orange-600"` | Cor do ícone |
| `estimatedDate` | `string` | `"a definir"` | Data estimada de conclusão |
| `teamSize` | `number` | `1` | Número de desenvolvedores |
| `features` | `FeatureProgress[]` | `[]` | Lista de funcionalidades |
| `showBackButton` | `boolean` | `true` | Exibir botão voltar |
| `showHomeButton` | `boolean` | `true` | Exibir botão página inicial |
| `customMessage` | `string` | `"Estamos trabalhando duro..."` | Mensagem personalizada |
| `customSubMessage` | `string` | `"Você será notificado..."` | Sub-mensagem |
| `className` | `string` | `""` | Classes CSS adicionais |

## Layout e Estrutura

### Container Principal
- **Layout**: `min-h-screen bg-background flex items-center justify-center p-4`
- **Largura máxima**: `max-w-4xl`
- **Espaçamento**: `space-y-6` entre cards

### Header Card
- **Ícone**: Círculo com fundo colorido (16x16)
- **Título**: Texto grande e negrito
- **Descrição**: Texto secundário
- **Informações**: Data estimada e tamanho da equipe
- **Botões**: Navegação (voltar/início)

### Progress Card (Condicional)
- **Título**: Com ícone de lâmpada
- **Funcionalidades**: Lista com nome, descrição, status e progresso
- **Badges**: Status coloridos
- **Progress bars**: Barras de progresso animadas

### Info Card
- **Mensagens**: Texto principal e secundário
- **Centralizado**: Layout centrado

## Funcionalidades

### Navegação
- **Voltar**: `navigate(-1)` - página anterior
- **Início**: `navigate("/")` - página inicial
- **Condicional**: Botões podem ser ocultados

### Status de Funcionalidades
- **Cores automáticas**: Baseadas no status
- **Progresso visual**: Barras de 0-100%
- **Descrições**: Contexto para cada funcionalidade

### Responsividade
- **Mobile-first**: Layout adaptável
- **Cards flexíveis**: Se ajustam ao conteúdo
- **Espaçamento responsivo**: Padding e margens adaptáveis

## Casos de Uso Comuns

- **Páginas em desenvolvimento**: Recursos ainda não implementados
- **Manutenção**: Sistemas temporariamente indisponíveis
- **Recursos premium**: Funcionalidades de planos pagos
- **Versões futuras**: Prévia de funcionalidades planejadas
- **Módulos desabilitados**: Recursos em configuração
- **Aplicativos mobile**: Páginas de "em breve"
- **APIs indisponíveis**: Serviços externos offline
- **Funcionalidades beta**: Recursos em teste

## Notas

- Requer React Router para navegação funcionar
- Cards de progresso só aparecem se `features` não estiver vazio
- Status de funcionalidades são case-sensitive
- Ícones devem ser componentes do Lucide React
- Layout responsivo funciona bem em modals e páginas completas
- Cores otimizadas para modo claro e escuro
- Componente totalmente customizável via props