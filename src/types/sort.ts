// types
import type { Data } from 'types/data';

export type SortField = keyof Data;

export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}
