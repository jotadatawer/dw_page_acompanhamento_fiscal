import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type StatusType = 
  | "Ativo" | "Inativo" | "Pendente" | "Aprovado" | "Rejeitado" 
  | "Vencido" | "Em Andamento" | "Concluído" | "Cancelado"
  | "Disponível" | "Processando" | "Erro" | "Atrasado"
  | "Alta" | "Média" | "Baixa";

interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
  color?: 'green' | 'yellow' | 'red' | 'blue' | 'gray' | 'default';
}

const getStatusVariant = (status: string) => {
  const statusLower = status.toLowerCase();
  
  // Status positivos - verde
  if (['ativo', 'aprovado', 'concluído', 'disponível'].includes(statusLower)) {
    return 'default'; // Verde padrão
  }
  
  // Status de atenção - amarelo
  if (['pendente', 'em andamento', 'processando', 'média'].includes(statusLower)) {
    return 'secondary';
  }
  
  // Status negativos - vermelho
  if (['inativo', 'rejeitado', 'vencido', 'cancelado', 'erro', 'atrasado', 'alta'].includes(statusLower)) {
    return 'destructive';
  }
  
  // Status neutros - cinza
  return 'outline';
};

const getStatusColor = (status: string) => {
  const statusLower = status.toLowerCase();
  
  if (['ativo', 'aprovado', 'concluído', 'disponível'].includes(statusLower)) {
    return 'text-green-800 bg-green-100 dark:bg-green-900/20 dark:text-green-400 border-green-200';
  }
  
  if (['pendente', 'em andamento', 'processando', 'média'].includes(statusLower)) {
    return 'text-yellow-800 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-200';
  }
  
  if (['inativo', 'rejeitado', 'vencido', 'cancelado', 'erro', 'atrasado', 'alta'].includes(statusLower)) {
    return 'text-red-800 bg-red-100 dark:bg-red-900/20 dark:text-red-400 border-red-200';
  }
  
  if (['baixa'].includes(statusLower)) {
    return 'text-blue-800 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 border-blue-200';
  }
  
  return 'bg-muted text-muted-foreground';
};

const getCustomColor = (color: string) => {
  switch (color) {
    case 'green':
      return 'text-green-800 bg-green-100 dark:bg-green-900/20 dark:text-green-400 border-green-200';
    case 'yellow':
      return 'text-yellow-800 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-200';
    case 'red':
      return 'text-red-800 bg-red-100 dark:bg-red-900/20 dark:text-red-400 border-red-200';
    case 'blue':
      return 'text-blue-800 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400 border-blue-200';
    case 'gray':
      return 'bg-muted text-muted-foreground';
    default:
      return '';
  }
};

const StatusBadge = ({ status, className, color }: StatusBadgeProps) => {
  const finalColor = color ? getCustomColor(color) : getStatusColor(status);
  const finalVariant = color === 'default' ? 'default' : (color ? 'outline' : getStatusVariant(status));
  
  return (
    <Badge 
      variant={finalVariant}
      className={cn(
        finalColor,
        className
      )}
    >
      {status}
    </Badge>
  );
};

export default StatusBadge;