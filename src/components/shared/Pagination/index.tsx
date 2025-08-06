// libraries
import type { FC } from 'react';
// components
import PaginationControls from 'components/shared/Pagination/Controls';
import PaginationDropdown from 'components/shared/Pagination/Dropdown';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
};

const Pagination: FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => (
  <div className="pagination">
    <PaginationControls
      currentPage={currentPage}
      onPageChange={onPageChange}
      totalPages={totalPages}
    />
    <PaginationDropdown
      onPageSizeChange={onPageSizeChange}
      pageSize={pageSize}
    />
  </div>
);

export default Pagination;
