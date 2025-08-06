// libraries
import type { FC } from 'react';
import TableHeadCell from 'components/Table/Head/Cell';
// constants
import { TABLE_COLUMNS } from 'constants/table';
// types
import type { SortConfig } from 'types/sort';
import type { TableAccessor } from 'types/table';

type TableHeadProps = {
  sortConfig: SortConfig | null;
  onSort: (accessor: TableAccessor) => void;
};

const TableHead: FC<TableHeadProps> = ({ sortConfig, onSort }) => (
  <thead>
    <tr>
      {TABLE_COLUMNS.map(({ label, accessor, sortable }) => {
        const isSorted = sortConfig?.field === accessor;
        const orderClass = isSorted && sortConfig.order;

        return (
          <TableHeadCell
            key={accessor}
            accessor={accessor}
            label={label}
            onClick={onSort}
            sortable={sortable}
            sortOrderClass={orderClass}
          />
        );
      })}
    </tr>
  </thead>
);

export default TableHead;
