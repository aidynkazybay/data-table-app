// libraries
import { useCallback, useState } from 'react';
// constants
import { DEFAULT_PAGE_SIZE } from 'constants/filters';

type UsePaginationReturn = {
  currentPage: number;
  pageSize: number;
  handlePageChange: (page: number) => void;
  handlePageSizeChange: (size: number) => void;
  resetPage: () => void;
};

export const usePagination = (onPaginate: (
  page: number,
  pageSize: number,
) => void): UsePaginationReturn => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(DEFAULT_PAGE_SIZE);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    onPaginate(page, pageSize);
  }, [onPaginate, pageSize]);

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
    setCurrentPage(1);
    onPaginate(1, size);
  }, [onPaginate]);

  const resetPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  return {
    currentPage,
    pageSize,
    handlePageChange,
    handlePageSizeChange,
    resetPage,
  };
};
