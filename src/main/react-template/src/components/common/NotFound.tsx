import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileQuestion, Home, Search, ArrowLeft, LucideIcon, MapPin, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export interface SuggestedLink {
  name: string;
  path: string;
  description: string;
  icon?: LucideIcon;
}

export interface NotFoundProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  iconColor?: string;
  showBackButton?: boolean;
  showHomeButton?: boolean;
  showSearchButton?: boolean;
  suggestedLinks?: SuggestedLink[];
  customMessage?: string;
  customSubMessage?: string;
  onSearch?: () => void;
  className?: string;
}

const NotFound: React.FC<NotFoundProps> = ({
  title = "Página Não Encontrada",
  description = "A página que você está procurando não existe ou foi movida para outro local.",
  icon: Icon = FileQuestion,
  iconColor = "text-blue-600",
  showBackButton = true,
  showHomeButton = true,
  showSearchButton = false,
  suggestedLinks = [],
  customMessage = "Não se preocupe! Isso acontece às vezes.",
  customSubMessage = "Verifique se o endereço está correto ou use os links abaixo para navegar.",
  onSearch,
  className = ""
}) => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleSearch = () => {
    if (onSearch) {
      onSearch();
    }
  };

  const handleSuggestedLink = (path: string) => {
    navigate(path);
  };

  return (
    <div className={`min-h-screen bg-background flex items-center justify-center p-4 ${className}`}>
      <div className="w-full max-w-4xl space-y-6">
        {/* Header Card */}
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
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
              <Badge variant="secondary" className="text-sm">
                Erro 404 - Not Found
              </Badge>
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
              {showSearchButton && onSearch && (
                <Button onClick={handleSearch} variant="outline">
                  <Search className="mr-2 h-4 w-4" />
                  Buscar
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Suggested Links Card - Only show if suggested links are provided */}
        {suggestedLinks.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-blue-500 dark:text-blue-400" />
                <span>Páginas Sugeridas</span>
              </CardTitle>
              <CardDescription>
                Talvez você esteja procurando por uma dessas páginas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {suggestedLinks.map((link, index) => {
                  const LinkIcon = link.icon || MapPin;
                  return (
                    <div
                      key={index}
                      className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                      onClick={() => handleSuggestedLink(link.path)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="mt-1">
                          <LinkIcon className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="space-y-1 flex-1">
                          <h4 className="font-medium text-sm">{link.name}</h4>
                          <p className="text-xs text-muted-foreground">{link.description}</p>
                          <code className="text-xs bg-muted px-2 py-1 rounded">{link.path}</code>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
              <div className="flex items-center justify-center space-x-1 text-xs text-muted-foreground mt-4">
                <Clock className="h-3 w-3" />
                <span>Última atualização: {new Date().toLocaleString('pt-BR')}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NotFound;