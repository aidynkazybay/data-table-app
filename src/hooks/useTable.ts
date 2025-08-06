// libraries
import { useCallback, useEffect, useState } from 'react';
// constants
import {
  DEFAULT_PAGE_SIZE,
  INITIAL_FILTERS,
  INITIAL_SORT_FIELD,
} from 'constants/filters';
// hooks
import { useFilter } from 'hooks/useFilter';
import { useLoadData } from 'hooks/useLoadData';
import { usePagination } from 'hooks/usePagination';
import { useSort } from 'hooks/useSort';
// types
import type { Data, LoadDataParams } from 'types/data';
import type { Filters } from 'types/filter';
import type { SortConfig } from 'types/sort';
import type { TableAccessor } from 'types/table';

type UseTableReturn = {
  data: Data[];
  sortConfig: SortConfig | null;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  handleSort: (accessor: TableAccessor) => void;
  handlePageChange: (page: number) => void;
  handlePageSizeChange: (size: number) => void;
  handleFilterSubmit: (filters: Filters) => void;
  handleFilterReset: () => void;
};

export const useTable = (): UseTableReturn => {
  const [data, setData] = useState<Data[]>([]);
  const [totalPages, setTotalPages] = useState<number>(1);

  const { sortConfig, handleSortChange } = useSort();
  const { loadData } = useLoadData(setData);

  const {
    currentPage,
    pageSize,
    handlePageChange,
    handlePageSizeChange,
    resetPage,
  } = usePagination((page, size) => reload({ page, pageSize: size }));

  const { filters, handleFilterSubmit } = useFilter((newFilters) => {
    resetPage();
    reload({ page: 1, filters: newFilters });
  });

  const loadAndSetTotalPages = useCallback(async (params: LoadDataParams) => {
    const response = await loadData(params);

    if (response) {
      setTotalPages(response.pagination.totalPages);
    }
  }, [loadData]);

  const reload = useCallback(({
    page: overridePage = currentPage,
    pageSize: overrideSize = pageSize,
    filters: overrideFilters = filters,
    sortConfig: overrideSort = sortConfig,
  }: Partial<LoadDataParams>) => {
    loadAndSetTotalPages({
      filters: overrideFilters,
      page: overridePage,
      pageSize: overrideSize,
      sortConfig: overrideSort ?? null,
    });
  }, [
    loadAndSetTotalPages,
    filters,
    sortConfig,
    currentPage,
    pageSize,
  ]);

  useEffect(() => {
    reload({});
  }, [reload]);

  const handleSort = (accessor: TableAccessor): void => {
    handleSortChange(accessor);
    resetPage();
    reload({ page: 1 });
  };

  const handleFilterReset = () => {
    resetPage();
    handleSortChange(INITIAL_SORT_FIELD);
    handlePageSizeChange(DEFAULT_PAGE_SIZE);
    handleFilterSubmit(INITIAL_FILTERS);
  };

  return {
    data,
    sortConfig,
    currentPage,
    totalPages,
    pageSize,
    handleSort,
    handlePageChange,
    handlePageSizeChange,
    handleFilterSubmit,
    handleFilterReset,
  };
};
