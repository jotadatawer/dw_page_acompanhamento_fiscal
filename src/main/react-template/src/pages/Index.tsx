import { NavigationCard } from '@/components/common';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutDashboard } from 'lucide-react';

const Index = () => {
  return (
    <div className="w-full p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Bem-vindo ao Sistema de Gestão</h1>
        <p className="text-muted-foreground">
          Gerencie seus dados, projetos e muito mais em um só lugar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <NavigationCard
          title="Dashboard"
          description="Visão geral do sistema e estatísticas principais"
          icon={LayoutDashboard}
          buttonText="Acessar Dashboard"
          href="/dashboard"
        />
        <NavigationCard
          title="Navegação em cards"
          description="Utilize esse recursos para uma navegação em card simples"
          icon={LayoutDashboard}
          buttonText="Acessar Dashboard"
          href="/dashboard"
        />
        <NavigationCard
          title="Navegação em cards"
          description="Utilize esse recursos para uma navegação em card simples"
          icon={LayoutDashboard}
          buttonText="Acessar Dashboard"
          href="/dashboard"
        />
      </div>

      <div className="mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Recursos Principais</CardTitle>
            <CardDescription>
              Explore as funcionalidades disponíveis no sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold">Gestão</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Cadastro de receitas e custos</li>
                  <li>Controle por mês e ano</li>
                  <li>Categorização de itens</li>
                  <li>Relatórios e dashboards</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Interface Moderna</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>Design responsivo</li>
                  <li>Tema claro/escuro</li>
                  <li>Componentes reutilizáveis</li>
                  <li>Navegação intuitiva</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;