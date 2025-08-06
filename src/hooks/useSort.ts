// libraries
import { useState } from 'react';
// types
import type { SortConfig } from 'types/sort';
import type { TableAccessor } from 'types/table';

type UseSortReturn = {
  sortConfig: SortConfig | null;
  handleSortChange: (field: TableAccessor) => void;
};

export const useSort = (): UseSortReturn => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  const handleSortChange = (field: TableAccessor): void => {
    setSortConfig((prevSort) => {
      if (!prevSort || prevSort.field !== field) {
        return { field, order: 'asc' };
      }

      if (prevSort.order === 'asc') {
        return { field, order: 'desc' };
      }

      return null;
    });
  };

  return { sortConfig, handleSortChange };
};
