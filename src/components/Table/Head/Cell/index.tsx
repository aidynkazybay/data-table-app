// libraries
import type { FC } from 'react';
// types
import type { TableAccessor } from 'types/table';

import clsx from 'clsx';

type TableHeadCellProps = {
  label: string;
  accessor: TableAccessor;
  sortable: boolean;
  onClick: (accessor: TableAccessor) => void;
  sortOrderClass?: string;
};

const TableHeadCell: FC<TableHeadCellProps> = ({
  label,
  accessor,
  sortable,
  onClick,
  sortOrderClass,
}) => {
  const handleClick = () => {
    if (sortable) {
      onClick(accessor);
    }
  };

  return (
    <th
      className={`table-header table-header-${accessor}`}
      onClick={handleClick}
    >
      <span
        className={clsx(
          'table-header-inner',
          sortable && 'arrows',
          sortable && sortOrderClass,
        )}
      >
        {label}
      </span>
    </th>
  );
};

export default TableHeadCell;
