import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Home, RefreshCw, ArrowLeft, LucideIcon, Bug, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface ErrorDetails {
  code: string;
  message: string;
  timestamp: string;
  requestId?: string;
}

export interface InternalServerErrorProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  iconColor?: string;
  errorDetails?: ErrorDetails;
  showBackButton?: boolean;
  showHomeButton?: boolean;
  showRefreshButton?: boolean;
  customMessage?: string;
  customSubMessage?: string;
  onRefresh?: () => void;
  className?: string;
}

const InternalServerError: React.FC<InternalServerErrorProps> = ({
  title = "Erro Interno do Servidor",
  description = "Ocorreu um erro interno no servidor. Nossa equipe foi notificada e está trabalhando para resolver o problema.",
  icon: Icon = AlertTriangle,
  iconColor = "text-red-600",
  errorDetails,
  showBackButton = true,
  showHomeButton = true,
  showRefreshButton = true,
  customMessage = "Pedimos desculpas pelo inconveniente. Tente novamente em alguns minutos.",
  customSubMessage = "Se o problema persistir, entre em contato com o suporte técnico.",
  onRefresh,
  className = ""
}) => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleRefresh = () => {
    if (onRefresh) {
      onRefresh();
    } else {
      window.location.reload();
    }
  };

  const formatTimestamp = (timestamp: string) => {
    try {
      return new Date(timestamp).toLocaleString('pt-BR');
    } catch {
      return timestamp;
    }
  };

  return (
    <div className={`min-h-screen bg-background flex items-center justify-center p-4 ${className}`}>
      <div className="w-full max-w-4xl space-y-6">
        {/* Header Card */}
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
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
              <Badge variant="destructive" className="text-sm">
                Erro 500 - Internal Server Error
              </Badge>
            </div>

            <div className="flex justify-center space-x-4">
              {showRefreshButton && (
                <Button onClick={handleRefresh} variant="default">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Tentar Novamente
                </Button>
              )}
              {showBackButton && (
                <Button onClick={handleGoBack} variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Voltar
                </Button>
              )}
              {showHomeButton && (
                <Button onClick={handleGoHome} variant="outline">
                  <Home className="mr-2 h-4 w-4" />
                  Página Inicial
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Error Details Card - Only show if error details are provided */}
        {errorDetails && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bug className="h-5 w-5 text-red-500 dark:text-red-400" />
                <span>Detalhes do Erro</span>
              </CardTitle>
              <CardDescription>
                Informações técnicas sobre o erro ocorrido
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Código do Erro:</span>
                      <Badge variant="outline">{errorDetails.code}</Badge>
                    </div>
                    {errorDetails.requestId && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">ID da Requisição:</span>
                        <code className="text-xs bg-muted px-2 py-1 rounded">{errorDetails.requestId}</code>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Horário:</span>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-xs">{formatTimestamp(errorDetails.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {errorDetails.message && (
                  <div className="space-y-2">
                    <span className="text-sm font-medium text-muted-foreground">Mensagem:</span>
                    <div className="bg-muted p-3 rounded-md">
                      <code className="text-sm">{errorDetails.message}</code>
                    </div>
                  </div>
                )}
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

export default InternalServerError;