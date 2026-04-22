
import * as React from "react";
import { Control, FieldPath, FieldValues, PathValue, useFormContext } from "react-hook-form";
import { useState, useEffect } from "react";

import { cn } from "@/lib/utils";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Check, ChevronsUpDown } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";

// =============================
// Types
// =============================
export type ComboboxOptionValue = string | number;

// Base props shared by both controlled and form versions
interface ComboboxBaseProps<TOption> {
  /** Visible label; accepts string or ReactNode */
  label?: React.ReactNode;

  /** Static items to render in the list (optional when using fetch) */
  options?: readonly TOption[];

  /** Extract the value that is stored in the form state */
  getOptionValue: (option: TOption) => ComboboxOptionValue;

  /** Extract the label shown to users */
  getOptionLabel: (option: TOption) => string;

  /** Optional unique key for React. Defaults to getOptionValue */
  getOptionKey?: (option: TOption) => React.Key;

  /** Placeholder for the button (when nothing is selected) */
  placeholder?: string;
  /** Placeholder for the search input inside the popover */
  searchPlaceholder?: string;

  /** Show a loading text in the empty state */
  loading?: boolean; // external loading (kept for backwards compatibility)
  loadingText?: string;
  emptyText?: string;

  /** Disable the field */
  disabled?: boolean;

  /** Alignment of the popover content */
  popoverAlign?: "start" | "center" | "end";

  /** Class name for the trigger button */
  className?: string;

  /** Mark the label with * (visual only). Validation remains up to your schema. */
  requiredMark?: boolean;

  /** Para exibir no tooltip Alt+Ctrl */
  labelField?: string;

  // =============================
  // Async fetching (optional)
  // =============================
  /**
   * Provide this to enable async fetching. It will be called with the current query
   * and an AbortSignal. Return the list of options for the menu.
   */
  fetchOptions?: (args: { query: string; signal: AbortSignal }) => Promise<readonly TOption[]>;
  /** When true, fetch runs on open and on each query change (default true if fetchOptions is present) */
  serverSearch?: boolean;
  /** Debounce time before firing fetch on query updates (ms). Default: 300 */
  debounceMs?: number;
  /** Minimum characters before search triggers. Default: 0 */
  minChars?: number;
  /** Auto-fetch when popover opens. Default: true if fetchOptions is provided */
  fetchOnOpen?: boolean;
  /** Called on fetch errors. If not provided, errors are swallowed. */
  onFetchError?: (error: unknown) => void;
}

// Props for react-hook-form integration
interface ComboboxFormProps<F extends FieldValues, TOption> extends ComboboxBaseProps<TOption> {
  control: Control<F>;
  /** Path to the form field e.g. "tMov.codTb1Fat" */
  name: FieldPath<F>;
  
  /** Optional callback fired when an option is selected */
  onOptionSelected?: (args: {
    option: TOption;
    value: ComboboxOptionValue;
    label: string;
    /** Access to RHF helpers from the surrounding FormProvider */
    setValue: ReturnType<typeof useFormContext>["setValue"];
  }) => void;
}

// Props for controlled usage without react-hook-form
interface ComboboxControlledProps<TOption> extends ComboboxBaseProps<TOption> {
  /** Current selected value */
  value?: ComboboxOptionValue;
  /** Callback when value changes */
  onChange?: (value: ComboboxOptionValue | undefined) => void;
  
  /** Optional callback fired when an option is selected */
  onOptionSelected?: (args: {
    option: TOption;
    value: ComboboxOptionValue;
    label: string;
  }) => void;
}

// Union type for the component props
export type ComboboxFieldProps<F extends FieldValues, TOption> = 
  | ComboboxFormProps<F, TOption>
  | ComboboxControlledProps<TOption>;

// Type guards
function isFormProps<F extends FieldValues, TOption>(
  props: ComboboxFieldProps<F, TOption>
): props is ComboboxFormProps<F, TOption> {
  return 'control' in props && 'name' in props;
}

function isControlledProps<F extends FieldValues, TOption>(
  props: ComboboxFieldProps<F, TOption>
): props is ComboboxControlledProps<TOption> {
  return 'value' in props || 'onChange' in props;
}

// =============================
// Utils
// =============================
function useDebouncedCallback<T extends (...args: any[]) => void>(cb: T, delay: number) {
  const timeoutRef = React.useRef<number | null>(null);
  const savedCb = React.useRef(cb);
  React.useEffect(() => {
    savedCb.current = cb;
  }, [cb]);

  const call = React.useCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => savedCb.current(...args), delay);
  }, [delay]);

  React.useEffect(() => () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
  }, []);

  return call as T;
}

// =============================
// Component
// =============================
export function AutoCompleteFieldForm<F extends FieldValues, TOption>(props: ComboboxFieldProps<F, TOption>) {
  const {
    label,
    options = [],
    getOptionValue,
    getOptionLabel,
    getOptionKey,
    placeholder = "Selecione...",
    searchPlaceholder = "Buscar...",
    loading: externalLoading = false,
    loadingText = "Carregando...",
    emptyText = "Nenhum resultado.",
    disabled,
    popoverAlign = "start",
    className,
    requiredMark,
    onOptionSelected,
    fetchOptions,
    serverSearch: serverSearchProp,
    debounceMs = 300,
    minChars = 0,
    fetchOnOpen: fetchOnOpenProp,
    onFetchError,
    labelField,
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
    if (labelField) {
      return labelField;
    }
    
    // Caso contrário, usa o comportamento padrão
    if (isFormProps(props)) {
      return props.name;
    }
    return 'autocomplete-field';
  };

  // Props comuns para o tooltip
  const tooltipProps = {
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

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [items, setItems] = React.useState<readonly TOption[]>(options || []);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [fetchError, setFetchError] = React.useState<unknown>(null);

  const serverSearch = fetchOptions ? (serverSearchProp ?? true) : false;
  const fetchOnOpen = fetchOptions ? (fetchOnOpenProp ?? true) : false;

  // Conditionally get setValue only if using react-hook-form
  const formContext = isFormProps(props) ? useFormContext() : null;
  const setValue = formContext?.setValue;

  // Keep local items in sync if static options change and no serverSearch
  React.useEffect(() => {
    if (!fetchOptions || !serverSearch) setItems(options || []);
  }, [options, fetchOptions, serverSearch]);

  // Abort management
  const abortRef = React.useRef<AbortController | null>(null);
  const runFetch = React.useCallback(async (q: string) => {
    if (!fetchOptions) return;
    if (q.length < minChars && serverSearch) {
      // Not enough chars to search; clear list when serverSearch
      setItems([]);
      return;
    }
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setFetchError(null);
    try {
      const data = await fetchOptions({ query: q, signal: controller.signal });
      setItems(data);
    } catch (err) {
      if ((err as any)?.name === "AbortError") return;
      setFetchError(err);
      onFetchError?.(err);
    } finally {
      setLoading(false);
    }
  }, [fetchOptions, minChars, onFetchError, serverSearch]);

  const debouncedFetch = useDebouncedCallback(runFetch, debounceMs);

  // Fetch when opening
  React.useEffect(() => {
    if (open && fetchOptions && fetchOnOpen) {
      debouncedFetch(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, fetchOptions, fetchOnOpen]);

  // Fetch on query changes (server search)
  React.useEffect(() => {
    if (fetchOptions && serverSearch) {
      debouncedFetch(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, fetchOptions, serverSearch]);

  const findByValue = React.useCallback(
    (value: ComboboxOptionValue | null | undefined) => {
      if (value === null || value === undefined) return undefined;
      const list = (items || []) as TOption[];
      return list.find((opt) => String(getOptionValue(opt)) === String(value));
    },
    [items, getOptionValue]
  );

  const visibleItems = React.useMemo(() => {
    const safeItems = items || [];
    if (serverSearch) return safeItems; // server already filtered
    if (!query) return safeItems;
    const q = query.toLowerCase();
    return safeItems.filter((opt) =>
      `${getOptionValue(opt)} - ${getOptionLabel(opt)}`.toLowerCase().includes(q)
    );
  }, [items, query, serverSearch, getOptionLabel, getOptionValue]);

  // Render with react-hook-form integration
  if (isFormProps(props)) {
    return (
      <FormField
        control={props.control}
        name={props.name}
        render={({ field }) => {
          const selected = findByValue(field.value as ComboboxOptionValue);
          const selectedLabel = selected ? getOptionLabel(selected) : undefined;

          return (
            <FormItem>
              {label && (
                <FormLabel>
                  {label} {requiredMark ? <span className="text-destructive">*</span> : null}
                </FormLabel>
              )}

              <Popover open={open} onOpenChange={setOpen} modal={true}>
                <PopoverTrigger asChild>
                  <FormControl>
                    <div {...tooltipProps}>
                      <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className={cn(
                          "w-full justify-between",
                          !field.value && "text-muted-foreground",
                          className
                        )}
                        disabled={disabled}
                      >
                       <span className="truncate">
                          {selected ? selectedLabel : placeholder}
                        </span>
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                      {showTooltip && (
                        <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                          {getFieldName()}
                        </div>
                      )}
                    </div>
                  </FormControl>
                </PopoverTrigger>

                <PopoverContent
                  align={popoverAlign}
                  className="w-[var(--radix-popover-trigger-width)] p-2 max-h-64 overflow-y-auto z-[99999]"
                  sideOffset={4}
                  avoidCollisions={true}
                  collisionPadding={8}
                >
                  <Command>
                    <CommandInput
                      placeholder={searchPlaceholder}
                      value={query}
                      onValueChange={setQuery}
                    />
                    <CommandList>
                      <CommandEmpty>
                        {externalLoading || loading
                          ? loadingText
                          : fetchError
                            ? "Falha ao buscar."
                            : emptyText}
                      </CommandEmpty>
                      <CommandGroup>
                      {visibleItems.map((option) => {
                        const value = getOptionValue(option);
                        const label = getOptionLabel(option);
                        const key = getOptionKey ? getOptionKey(option) : value;

                        return (
                          <CommandItem
                            key={key}
                            value={`${value} - ${label}`}
                            onSelect={() => {
                              // Update the RHF field value
                              field.onChange(value as PathValue<F, typeof props.name>);

                              // Allow side-effects from parent
                              onOptionSelected?.({ option, value, label, setValue });

                              setOpen(false);
                            }}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                String(field.value) === String(value) ? "opacity-100" : "opacity-0"
                              )}
                            />
                            {String(value)} - {label}
                          </CommandItem>
                        );
                      })}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>

              <FormMessage />
            </FormItem>
          );
        }}
      />
    );
  }

  // Render as controlled component without react-hook-form
  const controlledProps = props as ComboboxControlledProps<TOption>;
  const selected = findByValue(controlledProps.value);
  const selectedLabel = selected ? getOptionLabel(selected) : undefined;

  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          {label} {requiredMark ? <span className="text-destructive">*</span> : null}
        </label>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <div {...tooltipProps}>
            <Button
              type="button"
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className={cn(
                "w-full justify-between",
                !controlledProps.value && "text-muted-foreground",
                className
              )}
              disabled={disabled}
            >
             <span className="truncate">
                {selected ? selectedLabel : placeholder}
              </span>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
            {showTooltip && (
              <div className="absolute z-50 px-2 py-1 text-xs text-white bg-black rounded shadow-lg -top-8 left-0 whitespace-nowrap">
                {getFieldName()}
              </div>
            )}
          </div>
        </PopoverTrigger>

        <PopoverContent
          align={popoverAlign}
          className="w-[var(--radix-popover-trigger-width)] p-2 max-h-64 overflow-y-auto z-[99999]"
          sideOffset={4}
          avoidCollisions={true}
          collisionPadding={8}
        >
          <Command>
            <CommandInput
              placeholder={searchPlaceholder}
              value={query}
              onValueChange={setQuery}
            />
            <CommandList>
              <CommandEmpty>
                {externalLoading || loading
                  ? loadingText
                  : fetchError
                    ? "Falha ao buscar."
                    : emptyText}
              </CommandEmpty>
              <CommandGroup>
              {visibleItems.map((option) => {
                const value = getOptionValue(option);
                const label = getOptionLabel(option);
                const key = getOptionKey ? getOptionKey(option) : value;

                return (
                  <CommandItem
                    key={key}
                    value={`${value} - ${label}`}
                    onSelect={() => {
                      // Update the controlled value
                      controlledProps.onChange?.(value);

                      // Allow side-effects from parent (controlled version doesn't have setValue)
                      if (isControlledProps(props)) {
                        (onOptionSelected as ComboboxControlledProps<TOption>['onOptionSelected'])?.({ option, value, label });
                      }

                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        String(controlledProps.value) === String(value) ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {String(value)} - {label}
                  </CommandItem>
                );
              })}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}

// =============================
// Usage Examples
// =============================
/**
 * 1) With React Hook Form - Static options:
 *
 * <AutoCompleteFieldForm
 *   control={form.control}
 *   name={"tMov.codTb1Fat"}
 *   label="Código Tb1Fat"
 *   options={tb1FatOptions}
 *   getOptionValue={(o) => o.CODTB1FAT}
 *   getOptionLabel={(o) => o.DESCRICAO}
 *   onOptionSelected={({ option, setValue }) => setValue("tMov.lookupTb1Fat", option.DESCRICAO)}
 * />
 *
 * 2) With React Hook Form - Server-side search:
 *
 * <AutoCompleteFieldForm
 *   control={form.control}
 *   name={"tMov.codTb1Fat"}
 *   label="Código Tb1Fat"
 *   getOptionValue={(o) => o.CODTB1FAT}
 *   getOptionLabel={(o) => o.DESCRICAO}
 *   fetchOptions={async ({ query, signal }) => {
 *     const res = await fetch(`/api/tb1fat?search=${encodeURIComponent(query)}`, { signal });
 *     if (!res.ok) throw new Error("Erro ao buscar Tb1Fat");
 *     return (await res.json()) as { CODTB1FAT: string; DESCRICAO: string; id: string }[];
 *   }}
 *   serverSearch
 *   debounceMs={300}
 *   minChars={0}
 *   onOptionSelected={({ option, setValue }) => setValue("tMov.lookupTb1Fat", option.DESCRICAO)}
 * />
 *
 * 3) Controlled component (without React Hook Form) - Static options:
 *
 * const [selectedValue, setSelectedValue] = useState<string | undefined>();
 * 
 * <AutoCompleteFieldForm
 *   value={selectedValue}
 *   onChange={setSelectedValue}
 *   label="Código Tb1Fat"
 *   options={tb1FatOptions}
 *   getOptionValue={(o) => o.CODTB1FAT}
 *   getOptionLabel={(o) => o.DESCRICAO}
 *   onOptionSelected={({ option, value, label }) => {
 *     console.log('Selected:', { option, value, label });
 *   }}
 * />
 *
 * 4) Controlled component with async fetching:
 *
 * const [selectedValue, setSelectedValue] = useState<string | undefined>();
 * 
 * <AutoCompleteFieldForm
 *   value={selectedValue}
 *   onChange={setSelectedValue}
 *   label="Código Tb1Fat"
 *   getOptionValue={(o) => o.CODTB1FAT}
 *   getOptionLabel={(o) => o.DESCRICAO}
 *   fetchOptions={async ({ query, signal }) => {
 *     const res = await fetch(`/api/tb1fat?search=${encodeURIComponent(query)}`, { signal });
 *     if (!res.ok) throw new Error("Erro ao buscar Tb1Fat");
 *     return (await res.json());
 *   }}
 *   serverSearch
 *   onOptionSelected={({ option, value, label }) => {
 *     console.log('Selected:', { option, value, label });
 *   }}
 * />
 */