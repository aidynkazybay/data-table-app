// types
import type { TableColumn } from 'types/table';

export const TABLE_COLUMNS: TableColumn[] = [
  {
    label: 'ID',
    accessor: 'id',
    sortable: true,
  },
  {
    label: 'Full Name',
    accessor: 'fullName',
    sortable: true,
  },
  {
    label: 'Date',
    accessor: 'date',
    sortable: true,
  },
  {
    label: 'Status',
    accessor: 'status',
    sortable: false,
  },
  {
    label: 'Category',
    accessor: 'category',
    sortable: false,
  },
  {
    label: 'Description',
    accessor: 'description',
    sortable: false,
  },
  {
    label: 'Product Type',
    accessor: 'productType',
    sortable: false,
  },
];
