import { ReactNode, useState, useEffect } from "react";
import { Control, FieldPath, FieldValues } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  FormField as ShadcnFormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";

type FieldType = 'text' | 'email' | 'password' | 'number' | 'date' | 'textarea' | 'select' | 'checkbox' | 'switch' | 'custom';

interface SelectOption {
  value: string;
  label: string;
}

// Base props shared by both controlled and form versions
interface FormFieldBaseProps {
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  description?: string;
  className?: string;
  options?: SelectOption[]; // Para select
  rows?: number; // Para textarea
  children?: ReactNode; // Para custom
  labelField?: string; // Para exibir no tooltip Alt+Ctrl
}

// Props for react-hook-form integration
interface FormFieldWithControlProps<F extends FieldValues> extends FormFieldBaseProps {
  control: Control<F>;
  name: FieldPath<F>;
}

// Props for controlled usage without react-hook-form
interface FormFieldControlledProps extends FormFieldBaseProps {
  id: string;
  value?: string | number | boolean;
  onChange?: (value: any) => void;
  error?: string;
}

// Union type for the component props
export type FormFieldProps<F extends FieldValues = any> = 
  | FormFieldWithControlProps<F>
  | FormFieldControlledProps;

// Type guards
function isFormProps<F extends FieldValues>(
  props: FormFieldProps<F>
): props is FormFieldWithControlProps<F> {
  return 'control' in props && 'name' in props;
}

function isControlledProps<F extends FieldValues>(
  props: FormFieldProps<F>
): props is FormFieldControlledProps {
  return 'id' in props && ('value' in props || 'onChange' in props);
}

const InputFieldForm = <F extends FieldValues = any>(props: FormFieldProps<F>) => {
  const {
    label,
    type,
    placeholder,
    required = false,
    disabled = false,
    description,
    className,
    options = [],
    rows = 3,
    children
  } = props;

  // Estado para controlar se Alt+Ctrl estão pressionados
  const [showTooltip, setShowTooltip] = useState(false);
  const [isAltCtrlPressed, setIsAltCtrlPressed] = useState(false);

  // Hook para detectar Alt+Ctrl pressionados
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.ctrlKey) {
        setIsAltCtrlPressed(true);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (!e.altKey || !e.ctrlKey) {
        setIsAltCtrlPressed(false);
        setShowTooltip(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Função para obter o nome do campo
  const getFieldName = () => {
    // Se labelField estiver definido, usa ele no tooltip
    if (props.labelField) {
      return props.labelField;
    }
    
    // Caso contrário, usa o comportamento padrão
    if (isFormProps(props)) {
      return props.name;
    }
    return (props as FormFieldControlledProps).id;
  };
  const renderField = (fieldProps: { id?: string; value?: any; onChange?: (value: any) => void; error?: string }) => {
    const { id, value, onChange, error } = fieldProps;

    // Props comuns para todos os campos com tooltip
    const commonProps = {
      onMouseEnter: () => {
        if (isAltCtrlPressed) {
          setShowTooltip(true);
        }
      },
      onMouseLeave: () => {
        setShowTooltip(false);
      },
      style: { position: 'relative' as const }
    };
    
    switch (type) {
      case 'text':
      case 'email':
      case 'password':
      case 'date':
        return (
          <div {...commonProps}>
            <Input
              id={id}
              type={type}
              value={value as string || ''}
              onChange={(e) => onChange?.(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              className={cn(error && "border-red-500")}
            />
            {showTooltip && (
              <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                {getFieldName()}
              </div>
            )}
          </div>
        );
      
      case 'number':
        return (
          <div {...commonProps}>
            <Input
              id={id}
              type="number"
              step="0.01"
              value={value as number || ''}
              onChange={(e) => {
                const numValue = e.target.value === '' ? 0 : Number(e.target.value);
                onChange?.(numValue);
              }}
              placeholder={placeholder}
              disabled={disabled}
              className={cn(error && "border-red-500")}
            />
            {showTooltip && (
              <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                {getFieldName()}
              </div>
            )}
          </div>
        );
      
      case 'textarea':
        return (
          <div {...commonProps}>
            <Textarea
              id={id}
              value={value as string || ''}
              onChange={(e) => onChange?.(e.target.value)}
              placeholder={placeholder}
              disabled={disabled}
              rows={rows}
              className={cn(error && "border-red-500")}
            />
            {showTooltip && (
              <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                {getFieldName()}
              </div>
            )}
          </div>
        );
      
      case 'select':
        return (
          <div {...commonProps}>
            <Select
              value={value as string || ''}
              onValueChange={onChange}
              disabled={disabled}
            >
              <SelectTrigger className={cn(error && "border-red-500")}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {showTooltip && (
              <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                {getFieldName()}
              </div>
            )}
          </div>
        );
      
      case 'checkbox':
        return (
          <div className="flex items-center space-x-2" {...commonProps}>
            <Checkbox
              id={id}
              checked={value as boolean || false}
              onCheckedChange={onChange}
              disabled={disabled}
            />
            <Label
              htmlFor={id}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {label}
            </Label>
            {showTooltip && (
              <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                {getFieldName()}
              </div>
            )}
          </div>
        );
      
      case 'switch':
        return (
          <div className="flex items-center space-x-2" {...commonProps}>
            <Switch
              id={id}
              checked={value as boolean || false}
              onCheckedChange={onChange}
              disabled={disabled}
            />
            <Label htmlFor={id}>{label}</Label>
            {showTooltip && (
              <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                {getFieldName()}
              </div>
            )}
          </div>
        );
      
      case 'custom':
        return children;
      
      default:
        return null;
    }
  };

  // Render with react-hook-form integration
  if (isFormProps(props)) {
    return (
      <ShadcnFormField
        control={props.control}
        name={props.name}
        render={({ field }) => {
          if (type === 'checkbox' || type === 'switch') {
            return (
              <FormItem className={cn("space-y-2", className)}>
                {renderField({ 
                  id: field.name, 
                  value: field.value, 
                  onChange: field.onChange 
                })}
                {description && (
                  <p className="text-sm text-muted-foreground">{description}</p>
                )}
                <FormMessage />
              </FormItem>
            );
          }

          return (
            <FormItem className={cn("space-y-2", className)}>
              <FormLabel className={cn(required && "after:content-['*'] after:text-red-500 after:ml-1")}>
                {label}
              </FormLabel>
              <FormControl>
                {renderField({ 
                  id: field.name, 
                  value: field.value, 
                  onChange: field.onChange 
                })}
              </FormControl>
              {description && (
                <p className="text-sm text-muted-foreground">{description}</p>
              )}
              <FormMessage />
            </FormItem>
          );
        }}
      />
    );
  }

  // Render as controlled component without react-hook-form
  const controlledProps = props as FormFieldControlledProps;
  
  if (type === 'checkbox' || type === 'switch') {
    return (
      <div className={cn("space-y-2", className)}>
        {renderField({ 
          id: controlledProps.id, 
          value: controlledProps.value, 
          onChange: controlledProps.onChange,
          error: controlledProps.error
        })}
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        {controlledProps.error && (
          <p className="text-sm text-red-600 dark:text-red-400">{controlledProps.error}</p>
        )}
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={controlledProps.id} className={cn(required && "after:content-['*'] after:text-red-500 after:ml-1")}>
        {label}
      </Label>
      {renderField({ 
        id: controlledProps.id, 
        value: controlledProps.value, 
        onChange: controlledProps.onChange,
        error: controlledProps.error
      })}
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {controlledProps.error && (
        <p className="text-sm text-red-500">{controlledProps.error}</p>
      )}
    </div>
  );
};

export default InputFieldForm;

// =============================
// Usage Examples
// =============================
/**
 * 1) With React Hook Form - Text input:
 *
 * <InputFieldForm
 *   control={form.control}
 *   name="email"
 *   label="Email"
 *   type="text"
 *   placeholder="Digite seu email"
 *   required
 * />
 *
 * 1b) With React Hook Form - Text input with custom tooltip:
 *
 * <InputFieldForm
 *   control={form.control}
 *   name="email"
 *   label="Email"
 *   type="text"
 *   placeholder="Digite seu email"
 *   labelField="Campo de E-mail do Usuário"
 *   required
 * />
 *
 * 2) With React Hook Form - Select:
 *
 * <InputFieldForm
 *   control={form.control}
 *   name="category"
 *   label="Categoria"
 *   type="select"
 *   options={[
 *     { value: "1", label: "Categoria 1" },
 *     { value: "2", label: "Categoria 2" }
 *   ]}
 *   placeholder="Selecione uma categoria"
 * />
 *
 * 3) With React Hook Form - Checkbox:
 *
 * <InputFieldForm
 *   control={form.control}
 *   name="acceptTerms"
 *   label="Aceito os termos e condições"
 *   type="checkbox"
 * />
 *
 * 4) Controlled component (without React Hook Form) - Text input:
 *
 * const [email, setEmail] = useState('');
 * 
 * <InputFieldForm
 *   id="email"
 *   label="Email"
 *   type="text"
 *   value={email}
 *   onChange={setEmail}
 *   placeholder="Digite seu email"
 *   required
 * />
 *
 * 4b) Controlled component with custom tooltip:
 *
 * const [email, setEmail] = useState('');
 * 
 * <InputFieldForm
 *   id="email"
 *   label="Email"
 *   type="text"
 *   value={email}
 *   onChange={setEmail}
 *   placeholder="Digite seu email"
 *   labelField="E-mail para Login"
 *   required
 * />
 *
 * 5) Controlled component - Select with error:
 *
 * const [category, setCategory] = useState('');
 * const [error, setError] = useState('');
 * 
 * <InputFieldForm
 *   id="category"
 *   label="Categoria"
 *   type="select"
 *   value={category}
 *   onChange={setCategory}
 *   options={[
 *     { value: "1", label: "Categoria 1" },
 *     { value: "2", label: "Categoria 2" }
 *   ]}
 *   placeholder="Selecione uma categoria"
 *   error={error}
 * />
 *
 * 6) Custom field with React Hook Form:
 *
 * <InputFieldForm
 *   control={form.control}
 *   name="customField"
 *   label="Campo Customizado"
 *   type="custom"
 * >
 *   <div className="custom-component">
 *     Seu componente customizado aqui
 *   </div>
 * </InputFieldForm>
 */