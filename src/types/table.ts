// types
import type { Data } from 'types/data';

export type TableAccessor = keyof Data;

export interface TableColumn {
  label: string;
  accessor: TableAccessor;
  sortable: boolean;
}
