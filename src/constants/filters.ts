// types
import type { DropdownOption, Filters, RadioOption } from 'types/filter';
import type { SortConfig, SortField, SortOrder } from 'types/sort';

export const INITIAL_FILTERS: Filters = {
  status: ['active', 'inactive'],
  category: [
    'typeA',
    'typeB',
    'typeC',
  ],
  fullName: '',
  dateRange: {
    from: '2024-01-01',
    to: '2024-12-31',
  },
};

export const INITIAL_SORT_FIELD: SortField = 'fullName';

export const INITIAL_SORT_ORDER: SortOrder = 'asc';

export const INITIAL_SORT_CONFIG: SortConfig = {
  field: INITIAL_SORT_FIELD,
  order: INITIAL_SORT_ORDER,
};

export const DEFAULT_PAGE_SIZE: number = 10;

export const STATUS_OPTIONS: RadioOption[] = [
  { label: 'Active', value: 'active' },
  { label: 'Inactive', value: 'inactive' },
  { label: 'All', value: 'all' },
];

export const CATEGORY_OPTIONS: DropdownOption[] = [
  { label: 'Type A', value: 'typeA' },
  { label: 'Type B', value: 'typeB' },
  { label: 'Type C', value: 'typeC' },
];
