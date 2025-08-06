// libraries
import type { FC } from 'react';
// components
import PaginationControlsButton
  from 'components/shared/Pagination/Controls/Button';
// constants
import { PAGINATION_ELLIPSIS } from 'constants/pagination';
// helpers
import { getPaginationPages } from 'helpers/getPaginationPages';
// static
import ArrowNextIcon from 'assets/icons/arrow-next.svg?react';
import ArrowPrevIcon from 'assets/icons/arrow-prev.svg?react';
import type { PaginationPage } from 'types/pagination';

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const PaginationControls: FC<PaginationControlsProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  const pages: PaginationPage[] = getPaginationPages(currentPage, totalPages);

  const handlePrevClick = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="pagination-controls">
      <PaginationControlsButton
        disabled={currentPage === 1}
        onClick={handlePrevClick}
      >
        <ArrowPrevIcon className="pagination-arrow prev" />
      </PaginationControlsButton>
      {pages.map((page, index, arr) => {
        if (page === PAGINATION_ELLIPSIS) {
          const prev = arr[index - 1];
          const next = arr[index + 1];
          const key = `dots-${prev}-${next}`;

          return (
            <span key={key} className="pagination-dots">
              {PAGINATION_ELLIPSIS}
            </span>
          );
        }

        return (
          <PaginationControlsButton
            key={page}
            active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </PaginationControlsButton>
        );
      })}
      <PaginationControlsButton
        disabled={currentPage === totalPages}
        onClick={handleNextClick}
      >
        <ArrowNextIcon className="pagination-arrow next" />
      </PaginationControlsButton>
    </div>
  );
};

export default PaginationControls;
