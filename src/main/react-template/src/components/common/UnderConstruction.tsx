import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Construction, Home, Clock, Users, Lightbulb, ArrowLeft, LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface FeatureProgress {
  name: string;
  progress: number;
  status: string;
  description: string;
}

export interface UnderConstructionProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  iconColor?: string;
  estimatedDate?: string;
  teamSize?: number;
  features?: FeatureProgress[];
  showBackButton?: boolean;
  showHomeButton?: boolean;
  customMessage?: string;
  customSubMessage?: string;
  className?: string;
}

const UnderConstruction: React.FC<UnderConstructionProps> = ({
  title = "Recurso em Desenvolvimento",
  description = "Este recurso está sendo desenvolvido e estará disponível em breve",
  icon: Icon = Construction,
  iconColor = "text-orange-600",
  estimatedDate = "a definir",
  teamSize = 1,
  features = [],
  showBackButton = true,
  showHomeButton = true,
  customMessage = "Estamos trabalhando duro para trazer novos recursos incríveis!",
  customSubMessage = "Você será notificado assim que este recurso estiver disponível.",
  className = ""
}) => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Em andamento":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
      case "Planejado":
        return "bg-muted text-muted-foreground";
      case "Quase pronto":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "Iniciado":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className={`min-h-screen bg-background flex items-center justify-center p-4 ${className}`}>
      <div className="w-full max-w-4xl space-y-6">
        {/* Header Card */}
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <Icon className={`h-8 w-8 ${iconColor}`} />
            </div>
            <CardTitle className="text-3xl font-bold">
              {title}
            </CardTitle>
            <CardDescription className="text-lg">
              {description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>Previsão: {estimatedDate}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>Equipe: {teamSize} desenvolvedor(es)</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-4">
              {showBackButton && (
                <Button onClick={handleGoBack} variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Voltar
                </Button>
              )}
              {showHomeButton && (
                <Button onClick={handleGoHome}>
                  <Home className="mr-2 h-4 w-4" />
                  Página Inicial
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Progress Card - Only show if features are provided */}
        {features.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lightbulb className="h-5 w-5 text-yellow-500 dark:text-yellow-400" />
                <span>Progresso do Desenvolvimento</span>
              </CardTitle>
              <CardDescription>
                Acompanhe o status das funcionalidades em desenvolvimento
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-medium">{feature.name}</h4>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                      <Badge className={getStatusColor(feature.status)}>
                        {feature.status}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progresso</span>
                        <span className="font-medium">{feature.progress}%</span>
                      </div>
                      <Progress value={feature.progress} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Card */}
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-foreground">
                {customMessage}
              </p>
              <p className="text-sm text-muted-foreground">
                {customSubMessage}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UnderConstruction;