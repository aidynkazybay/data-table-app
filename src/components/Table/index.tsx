// libraries
import type { FC } from 'react';
// components
import TableBody from 'components/Table/Body';
import TableHead from 'components/Table/Head';
// types
import type { Data } from 'types/data';
import type { SortConfig } from 'types/sort';
import type { TableAccessor } from 'types/table';

type TableProps = {
  data: Data[];
  sortConfig: SortConfig | null;
  onSort: (accessor: TableAccessor) => void;
};

const Table: FC<TableProps> = ({ data, sortConfig, onSort }) => (
  <table className="table">
    <TableHead onSort={onSort} sortConfig={sortConfig} />
    <TableBody data={data} />
  </table>
);

export default Table;
