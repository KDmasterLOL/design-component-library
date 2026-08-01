export type DataTableColumn<T extends Record<string, unknown>> = {
  key: keyof T & string;
  label: string;
  sortable?: boolean;
  searchable?: boolean;
  align?: 'left' | 'center' | 'right';
  format?: (value: T[keyof T], row: T) => string | number;
};
