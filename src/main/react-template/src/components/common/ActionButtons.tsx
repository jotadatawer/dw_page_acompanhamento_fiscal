import { Button } from "@/components/ui/button";
import {
  Eye,
  Edit,
  Download,
  Trash2,
  Check,
  X,
  Mail,
  Phone,
  MoreHorizontal
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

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

const getActionIcon = (type: ActionButtonConfig['type']) => {
  switch (type) {
    case 'view':
      return <Eye className="h-4 w-4" />;
    case 'edit':
      return <Edit className="h-4 w-4" />;
    case 'download':
      return <Download className="h-4 w-4" />;
    case 'delete':
      return <Trash2 className="h-4 w-4" />;
    case 'approve':
      return <Check className="h-4 w-4" />;
    case 'reject':
      return <X className="h-4 w-4" />;
    case 'email':
      return <Mail className="h-4 w-4" />;
    case 'phone':
      return <Phone className="h-4 w-4" />;
    default:
      return null;
  }
};

const getActionVariant = (type: ActionButtonConfig['type']): ActionButtonConfig['variant'] => {
  switch (type) {
    case 'delete':
    case 'reject':
      return 'destructive';
    case 'approve':
      return 'default';
    default:
      return 'outline';
  }
};

const ActionButtons = ({
  actions,
  size = 'sm',
  showAsDropdown = false,
  maxVisibleActions = 3
}: ActionButtonsProps) => {
  if (showAsDropdown || actions.length > maxVisibleActions) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="outline" size={size}>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {actions.map((action, index) => (

            <DropdownMenuItem
              key={index}
              onClick={action.onClick}
              disabled={action.disabled}
              className="flex items-center gap-2"
            >
              {action.icon || getActionIcon(action.type)}
              {action.label || action.type}
            </DropdownMenuItem>

          ))}
        </DropdownMenuContent>
      </DropdownMenu>

    );
  }

  return (
    <div className="flex gap-1">
      {actions.map((action, index) => (
        <Tooltip key={index}>
          {action.tooltip && <TooltipContent>{action.tooltip}</TooltipContent>}
          <TooltipTrigger asChild>
            <Button
              type="button"
              key={index}
              variant={action.variant || getActionVariant(action.type)}
              size={size}
              onClick={action.onClick}
              disabled={action.disabled}
              className="px-2"
            >
              {action.icon || getActionIcon(action.type)}
              {action.label && <span className="ml-1">{action.label}</span>}
            </Button>
          </TooltipTrigger>
        </Tooltip>
      ))
      }
    </div >
  );
};

export default ActionButtons;