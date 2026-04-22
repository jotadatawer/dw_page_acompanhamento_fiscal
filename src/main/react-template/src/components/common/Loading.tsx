import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, RefreshCw, RotateCcw, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type LoadingSize = 'sm' | 'md' | 'lg' | 'xl';
export type LoadingVariant = 'spinner' | 'dots' | 'pulse' | 'bounce';
export type LoadingType = 'page' | 'inline' | 'overlay' | 'card';

export interface LoadingProps {
  size?: LoadingSize;
  variant?: LoadingVariant;
  type?: LoadingType;
  message?: string;
  subMessage?: string;
  icon?: LucideIcon;
  showCard?: boolean;
  className?: string;
  iconClassName?: string;
  messageClassName?: string;
}

const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  variant = 'spinner',
  type = 'inline',
  message = 'Carregando...',
  subMessage,
  icon: Icon = Loader2,
  showCard = false,
  className = '',
  iconClassName = '',
  messageClassName = ''
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          icon: 'h-4 w-4',
          text: 'text-sm',
          spacing: 'space-y-2'
        };
      case 'md':
        return {
          icon: 'h-6 w-6',
          text: 'text-base',
          spacing: 'space-y-3'
        };
      case 'lg':
        return {
          icon: 'h-8 w-8',
          text: 'text-lg',
          spacing: 'space-y-4'
        };
      case 'xl':
        return {
          icon: 'h-12 w-12',
          text: 'text-xl',
          spacing: 'space-y-6'
        };
      default:
        return {
          icon: 'h-6 w-6',
          text: 'text-base',
          spacing: 'space-y-3'
        };
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'spinner':
        return 'animate-spin';
      case 'dots':
        return 'animate-pulse';
      case 'pulse':
        return 'animate-pulse';
      case 'bounce':
        return 'animate-bounce';
      default:
        return 'animate-spin';
    }
  };

  const getTypeClasses = () => {
    switch (type) {
      case 'page':
        return 'min-h-screen flex items-center justify-center';
      case 'inline':
        return 'flex items-center justify-center';
      case 'overlay':
        return 'fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50';
      case 'card':
        return 'flex items-center justify-center p-8';
      default:
        return 'flex items-center justify-center';
    }
  };

  const sizeClasses = getSizeClasses();
  const variantClasses = getVariantClasses();
  const typeClasses = getTypeClasses();

  const renderDots = () => {
    if (variant !== 'dots') return null;
    
    return (
      <div className="flex space-x-1">
        <div className={cn("bg-primary rounded-full animate-bounce", 
          size === 'sm' ? 'h-2 w-2' : 
          size === 'md' ? 'h-3 w-3' : 
          size === 'lg' ? 'h-4 w-4' : 'h-5 w-5'
        )} style={{ animationDelay: '0ms' }} />
        <div className={cn("bg-primary rounded-full animate-bounce", 
          size === 'sm' ? 'h-2 w-2' : 
          size === 'md' ? 'h-3 w-3' : 
          size === 'lg' ? 'h-4 w-4' : 'h-5 w-5'
        )} style={{ animationDelay: '150ms' }} />
        <div className={cn("bg-primary rounded-full animate-bounce", 
          size === 'sm' ? 'h-2 w-2' : 
          size === 'md' ? 'h-3 w-3' : 
          size === 'lg' ? 'h-4 w-4' : 'h-5 w-5'
        )} style={{ animationDelay: '300ms' }} />
      </div>
    );
  };

  const renderIcon = () => {
    if (variant === 'dots') return renderDots();
    
    return (
      <Icon 
        className={cn(
          sizeClasses.icon,
          variantClasses,
          'text-primary',
          iconClassName
        )} 
      />
    );
  };

  const content = (
    <div className={cn('text-center', sizeClasses.spacing)}>
      {renderIcon()}
      {message && (
        <div className={cn(sizeClasses.text, 'font-medium text-foreground', messageClassName)}>
          {message}
        </div>
      )}
      {subMessage && (
        <div className={cn(
          size === 'sm' ? 'text-xs' : 'text-sm',
          'text-muted-foreground'
        )}>
          {subMessage}
        </div>
      )}
    </div>
  );

  if (showCard || type === 'card') {
    return (
      <div className={cn(typeClasses, className)}>
        <Card>
          <CardContent className="pt-6">
            {content}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className={cn(typeClasses, className)}>
      {content}
    </div>
  );
};

// Componentes pré-configurados para casos comuns
export const PageLoading: React.FC<Omit<LoadingProps, 'type'>> = (props) => (
  <Loading {...props} type="page" size="lg" />
);

export const InlineLoading: React.FC<Omit<LoadingProps, 'type'>> = (props) => (
  <Loading {...props} type="inline" size="sm" />
);

export const OverlayLoading: React.FC<Omit<LoadingProps, 'type'>> = (props) => (
  <Loading {...props} type="overlay" size="lg" />
);

export const CardLoading: React.FC<Omit<LoadingProps, 'type'>> = (props) => (
  <Loading {...props} type="card" showCard={true} />
);

export default Loading;