// types
import type { Category, Status } from 'types/data';

export interface Filters {
  status: Status[];
  category: Category[];
  fullName: string;
  dateRange: {
    from: string;
    to: string;
  };
}

export interface Option {
  label: string;
  value: string;
}

export interface RadioOption extends Option {
}

export interface DropdownOption extends Option {
}
