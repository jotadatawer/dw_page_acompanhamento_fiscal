export type FilterType = "text" | "number" | "boolean" | "enum";

export type TextOperator =
  | "contains"
  | "startsWith"
  | "endsWith"
  | "equals"
  | "notEquals";
export type NumberOperator = "eq" | "neq" | "gt" | "gte" | "lt" | "lte";
export type BooleanOperator = "isTrue" | "isFalse";
export type EnumOperator = "in" | "notIn";

export type ColumnFilterOperator =
  | TextOperator
  | NumberOperator
  | BooleanOperator
  | EnumOperator;

export type ColumnFilterMeta =
  | {
      filterType: "text";
      operators?: TextOperator[];
      placeholder?: string;
    }
  | {
      filterType: "number";
      operators?: NumberOperator[];
      placeholder?: string;
    }
  | {
      filterType: "boolean";
      operators?: BooleanOperator[];
    }
  | {
      filterType: "enum";
      operators?: EnumOperator[];
      options: { label: string; value: string }[];
      placeholder?: string;
      multi?: boolean;
    };

export type FilterValue =
  | { op: TextOperator | NumberOperator; value: string }
  | { op: BooleanOperator; value: boolean | null }
  | { op: EnumOperator; value: string[] };
