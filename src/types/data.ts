import type { Filters } from 'types/filter';
import type { SortConfig } from 'types/sort';

export type Status = 'active' | 'inactive';

export type Category = 'typeA' | 'typeB' | 'typeC';

export interface Data {
  id: number;
  fullName: string;
  date: string;
  status: Status;
  category: Category;
  description: string;
  productType: string;
}

export interface LoadDataParams {
  filters: Filters;
  page: number;
  pageSize: number;
  sortConfig?: SortConfig;
}
