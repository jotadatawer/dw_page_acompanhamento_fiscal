# Template React + TypeScript

Template moderno e completo para aplicações web, construído com React, TypeScript e uma arquitetura baseada em componentes reutilizáveis.

## 🚀 Características Principais

### Sistema de Navegação Dinâmica
- **Rotas automáticas**: Configuração centralizada em `/src/config/navigation.tsx`
- **Menu dinâmico**: Sidebar gerada automaticamente
- **Layout consistente**: Aplicação automática do layout em todas as páginas
- **Componentes flexíveis**: Suporte a qualquer componente React por rota

### Arquitetura de Componentes
- **Componentes comuns**: Biblioteca de componentes reutilizáveis
- **Layout responsivo**: Sistema de layout adaptável
- **Tema dinâmico**: Suporte a tema claro/escuro
- **TypeScript**: Tipagem completa em todo o projeto

### Funcionalidades do Sistema
- 📋 Gestão de Dados
- 📝 Controle de Documentos
- 🛡️ Gerenciamento de Registros
- 💰 Controle Financeiro
- 📊 Relatórios e Dashboards
- 🔐 Sistema de Autenticação
- 👥 Gerenciamento de Usuários
- 📱 Interface Responsiva

## 🛠️ Tecnologias Utilizadas

### Core
- **React 18** - Biblioteca principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **React Router** - Roteamento

### UI/UX
- **Tailwind CSS** - Framework CSS utilitário
- **Radix UI** - Componentes primitivos acessíveis
- **Lucide React** - Biblioteca de ícones
- **shadcn/ui** - Sistema de design

### Estado e Dados
- **TanStack Query** - Gerenciamento de estado servidor
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm, yarn ou pnpm

### Instalação

```bash
# Clone o repositório
git clone <repository-url>
cd template

# Instale as dependências
npm install
# ou
yarn install
# ou
pnpm install
```

### Desenvolvimento

```bash
# Inicie o servidor de desenvolvimento
npm run dev

# Acesse http://localhost:5173
```

### Build

```bash
# Build para produção
npm run build

# Preview do build
npm run preview
```

## 📁 Estrutura do Projeto

```
├── public/                 # Arquivos estáticos
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── components/         # Componentes da aplicação
│   │   ├── Layout/         # Componentes de layout
│   │   │   ├── Header.tsx  # Cabeçalho da aplicação
│   │   │   ├── Layout.tsx  # Layout principal
│   │   │   └── Sidebar.tsx # Barra lateral de navegação
│   │   ├── common/         # Componentes reutilizáveis
│   │   │   ├── ActionButtons.tsx
│   │   │   ├── CardGrid.tsx
│   │   │   ├── CardView.tsx
│   │   │   ├── DataTable.tsx
│   │   │   ├── FormField.tsx
│   │   │   ├── ListPage.tsx
│   │   │   ├── NavigationCard.tsx
│   │   │   ├── PageHeader.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── StatCard.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   ├── UnderConstruction.tsx
│   │   │   ├── index.ts    # Exportações centralizadas
│   │   │   └── README.md   # Documentação dos componentes
│   │   └── ui/             # Componentes base (shadcn/ui)
│   ├── config/             # Configurações
│   │   └── navigation.tsx  # Configuração de rotas e menu
│   ├── data/               # Dados mock e constantes
│   ├── hooks/              # Hooks customizados
│   │   ├── use-mobile.tsx
│   │   ├── use-theme.tsx
│   │   └── use-toast.ts
│   ├── lib/                # Utilitários
│   │   └── utils.ts
│   ├── pages/              # Páginas da aplicação
│   │   ├── erros/          # Páginas de erro
│   │   ├── EmConstrucao.tsx
│   │   └── Index.tsx
│   ├── types/              # Definições de tipos TypeScript
│   │   ├── index.ts
│   │   └── navigation.ts
│   ├── App.tsx             # Componente principal
│   ├── main.tsx            # Ponto de entrada
│   └── index.css           # Estilos globais
├── package.json            # Dependências e scripts
├── tailwind.config.ts      # Configuração do Tailwind
├── tsconfig.json           # Configuração do TypeScript
├── vite.config.ts          # Configuração do Vite
└── README.md               # Este arquivo
```

## 🧩 Arquitetura de Componentes

### Componentes Comuns (`/src/components/common/`)
Biblioteca de componentes reutilizáveis com documentação completa:

- **PageHeader**: Cabeçalho padronizado para páginas
- **SearchBar**: Barra de pesquisa configurável
- **StatCard**: Cards de estatísticas
- **StatusBadge**: Badges de status
- **DataTable**: Tabela de dados com funcionalidades avançadas
- **NavigationCard**: Cards de navegação estilizados
- **UnderConstruction**: Componente para páginas em desenvolvimento
- **ListPage**: Layout padronizado para páginas de listagem
- **ThemeToggle**: Alternador de tema claro/escuro

### Componentes de Layout (`/src/components/Layout/`)
- **Layout**: Estrutura principal da aplicação
- **Header**: Cabeçalho com título e controles
- **Sidebar**: Navegação lateral dinâmica

### Sistema de Navegação (`/src/config/navigation.tsx`)
Configuração centralizada que define:
- Rotas automáticas
- Estrutura do menu
- Componentes por rota
- Controle de visibilidade

## 🎨 Sistema de Design

### Temas
- **Tema claro/escuro**: Alternância automática
- **Cores consistentes**: Baseadas no Tailwind CSS
- **Componentes acessíveis**: Seguindo padrões WCAG

### Responsividade
- **Mobile-first**: Design responsivo por padrão
- **Breakpoints**: Configurados via Tailwind
- **Layout flexível**: Adaptável a diferentes tamanhos

## 📖 Documentação

- **Componentes**: Documentação completa em `/src/components/README.md`
- **Tipos**: Definições TypeScript em `/src/types/`
- **Exemplos**: Código de exemplo em cada componente

## 🔧 Configuração

### Variáveis de Ambiente
Crie um arquivo `.env.local` para configurações locais:

```env
# Exemplo de configurações
VITE_API_URL=http://localhost:3000
VITE_APP_TITLE=Minha Aplicação
```

### Personalização do Tema
Edite `tailwind.config.ts` para personalizar cores e estilos:

```typescript
// Exemplo de customização
theme: {
  extend: {
    colors: {
      primary: {
        // Suas cores personalizadas
      }
    }
  }
}
```

## 🚀 Deploy

Para fazer o deploy da aplicação:

```bash
# Build para produção
npm run build

# Os arquivos otimizados estarão na pasta dist/
```

### Opções de Deploy
- **Vercel**: Deploy automático via Git
- **Netlify**: Drag & drop da pasta `dist`
- **GitHub Pages**: Configuração via GitHub Actions
- **Docker**: Containerização para deploy em qualquer ambiente

## 🤝 Contribuição

### Como Contribuir
1. **Fork** o projeto
2. **Clone** seu fork localmente
3. **Crie** uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
4. **Commit** suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
5. **Push** para a branch (`git push origin feature/nova-funcionalidade`)
6. **Abra** um Pull Request

### Padrões de Código
- **ESLint**: Configuração automática de linting
- **TypeScript**: Tipagem obrigatória
- **Componentes**: Seguir padrões dos componentes existentes
- **Documentação**: Atualizar README quando necessário

### Adicionando Novos Componentes
1. Crie o componente em `/src/components/common/`
2. Adicione exportação em `/src/components/common/index.ts`
3. Documente no `/src/components/README.md`
4. Adicione tipos TypeScript apropriados

### Adicionando Novas Páginas
1. Crie o componente da página em `/src/pages/`
2. Adicione a configuração em `/src/config/navigation.tsx`
3. A rota será criada automaticamente

## 📚 Recursos Úteis

### Documentação
- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Radix UI](https://www.radix-ui.com/primitives)
- [shadcn/ui](https://ui.shadcn.com/)
- [Lucide Icons](https://lucide.dev/)

### Ferramentas de Desenvolvimento
- [Vite](https://vitejs.dev/) - Build tool
- [TanStack Query](https://tanstack.com/query) - Data fetching
- [React Hook Form](https://react-hook-form.com/) - Formulários
- [Zod](https://zod.dev/) - Validação de schemas

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe

Desenvolvido com ❤️ pela equipe de desenvolvimento.

---

**Template React + TypeScript** - Base sólida para desenvolvimento de aplicações modernas e eficientes.
