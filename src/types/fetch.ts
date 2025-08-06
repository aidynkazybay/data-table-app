// types
import type { Data } from 'types/data';
import type { Filters } from 'types/filter';
import type { SortConfig } from 'types/sort';

export interface FetchParams {
  filters: Filters;
  sort: SortConfig;
  pagination: {
    page: number;
    pageSize: number;
  };
}

export interface ApiResponse {
  data: Data[];
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
    totalRecords: number;
  };
  sort: SortConfig;
}
