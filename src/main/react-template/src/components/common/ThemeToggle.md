# ThemeToggle Component

O `ThemeToggle` é um componente React para alternar entre temas claro e escuro. Ele fornece uma interface visual elegante com animações suaves e ícones que representam cada modo de tema.

## Características

- **Alternância de temas**: Troca entre modo claro e escuro
- **Animações suaves**: Transições animadas entre ícones
- **Ícones intuitivos**: Sol para modo claro, lua para modo escuro
- **Acessibilidade**: Texto para leitores de tela
- **Design responsivo**: Botão compacto que se adapta ao layout
- **Integração com hook**: Utiliza hook personalizado para gerenciamento de tema
- **Efeito hover**: Classe `hover-scale` para feedback visual
- **Tipagem TypeScript**: Componente totalmente tipado

## Dependências

```typescript
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';
```

## Hook Necessário

O componente requer o hook `useTheme` que deve fornecer:
```typescript
interface ThemeHook {
  theme: 'light' | 'dark';          // Tema atual
  setTheme: (theme: string) => void; // Função para alterar tema
}
```

## Exemplos de Uso

### Uso Básico
```tsx
import { ThemeToggle } from '@/components/common/ThemeToggle';

function Header() {
  return (
    <header className="flex justify-between items-center p-4">
      <h1>Minha Aplicação</h1>
      <ThemeToggle />
    </header>
  );
}
```

### Em Barra de Navegação
```tsx
function Navbar() {
  return (
    <nav className="bg-background border-b">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Logo />
          <NavigationMenu />
        </div>
        
        <div className="flex items-center space-x-2">
          <UserMenu />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
```

### Em Sidebar
```tsx
function Sidebar() {
  return (
    <aside className="w-64 bg-card border-r p-4">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Menu</h2>
          <ThemeToggle />
        </div>
        
        <nav className="space-y-2">
          <SidebarItem href="/dashboard">Dashboard</SidebarItem>
          <SidebarItem href="/settings">Configurações</SidebarItem>
        </nav>
      </div>
    </aside>
  );
}
```

### Em Dropdown de Configurações
```tsx
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Settings } from "lucide-react";

function SettingsDropdown() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <Settings className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          Perfil
        </DropdownMenuItem>
        <DropdownMenuItem>
          Configurações
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <div className="flex items-center justify-between w-full">
            <span>Tema</span>
            <ThemeToggle />
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

### Em Modal de Configurações
```tsx
function SettingsModal({ isOpen, onClose }: any) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Configurações</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Aparência</h3>
              <p className="text-sm text-muted-foreground">
                Escolha entre tema claro ou escuro
              </p>
            </div>
            <ThemeToggle />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Notificações</h3>
              <p className="text-sm text-muted-foreground">
                Receber notificações por email
              </p>
            </div>
            <Switch />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

### Em Toolbar
```tsx
function EditorToolbar() {
  return (
    <div className="flex items-center justify-between p-2 border-b">
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm">
          <Bold className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Italic className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm">
          <Underline className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="sm">
          <Save className="h-4 w-4" />
        </Button>
        <ThemeToggle />
      </div>
    </div>
  );
}
```

### Com Estado Personalizado
```tsx
function CustomThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  
  const handleToggle = () => {
    setIsAnimating(true);
    setTheme(theme === 'light' ? 'dark' : 'light');
    
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };
  
  return (
    <div className="relative">
      <ThemeToggle />
      {isAnimating && (
        <div className="absolute inset-0 bg-primary/10 rounded animate-pulse" />
      )}
    </div>
  );
}
```

### Em Card de Preferências
```tsx
function PreferencesCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Preferências de Aparência</CardTitle>
        <CardDescription>
          Personalize a aparência da aplicação
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="font-medium">Tema</h4>
            <p className="text-sm text-muted-foreground">
              Alternar entre modo claro e escuro
            </p>
          </div>
          <ThemeToggle />
        </div>
        
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="font-medium">Animações</h4>
            <p className="text-sm text-muted-foreground">
              Habilitar animações na interface
            </p>
          </div>
          <Switch defaultChecked />
        </div>
      </CardContent>
    </Card>
  );
}
```

### Responsivo com Breakpoints
```tsx
function ResponsiveHeader() {
  return (
    <header className="flex items-center justify-between p-4">
      <div className="flex items-center space-x-4">
        <Logo />
        <h1 className="hidden md:block font-semibold">Dashboard</h1>
      </div>
      
      <div className="flex items-center space-x-2">
        {/* Desktop */}
        <div className="hidden md:flex items-center space-x-2">
          <Button variant="ghost">Configurações</Button>
          <ThemeToggle />
          <UserAvatar />
        </div>
        
        {/* Mobile */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Menu className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Configurações</DropdownMenuItem>
              <DropdownMenuItem asChild>
                <div className="flex items-center justify-between w-full">
                  <span>Tema</span>
                  <ThemeToggle />
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem>Perfil</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
```

## Estrutura do Componente

### Botão Container
- **Variante**: `ghost` - botão transparente
- **Tamanho**: `sm` - tamanho pequeno
- **Classes**: `hover-scale` - efeito de escala no hover
- **Evento**: `onClick={toggleTheme}` - função de alternância

### Ícones
- **Sol**: Visível no modo claro, oculto no escuro
- **Lua**: Oculto no modo claro, visível no escuro
- **Tamanho**: `h-[1.2rem] w-[1.2rem]` (19.2px)
- **Posicionamento**: Lua com `absolute` para sobreposição

### Animações
- **Transição**: `transition-all` em ambos os ícones
- **Rotação**: Sol roda -90° no modo escuro
- **Escala**: Ícones alternam entre scale-0 e scale-100
- **Suavidade**: Transições CSS nativas

### Acessibilidade
- **Screen Reader**: `<span className="sr-only">Alternar tema</span>`
- **Semântica**: Botão com função clara
- **Contraste**: Ícones visíveis em ambos os temas

## Estados dos Ícones

### Modo Claro (theme === 'light')
- **Sol**: `rotate-0 scale-100` (visível)
- **Lua**: `rotate-90 scale-0` (oculto)

### Modo Escuro (theme === 'dark')
- **Sol**: `dark:-rotate-90 dark:scale-0` (oculto)
- **Lua**: `dark:rotate-0 dark:scale-100` (visível)

## Casos de Uso Comuns

- **Headers**: Alternância de tema em cabeçalhos
- **Sidebars**: Controle de tema em barras laterais
- **Toolbars**: Parte de barras de ferramentas
- **Configurações**: Em modais e páginas de preferências
- **Dropdowns**: Dentro de menus de usuário
- **Cards**: Em cards de configuração
- **Mobile**: Em menus responsivos
- **Dashboards**: Controle rápido de aparência

## Notas

- Requer implementação do hook `useTheme` para funcionar
- As animações são baseadas em classes CSS do Tailwind
- O componente é totalmente controlado pelo estado do tema
- Suporte completo a acessibilidade com screen readers
- Design responsivo que funciona em qualquer contexto
- Efeito hover personalizado via classe `hover-scale`