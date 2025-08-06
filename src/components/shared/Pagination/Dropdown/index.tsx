// libraries
import type { ChangeEvent, FC } from 'react';
// constants
import { PAGE_SIZE_OPTIONS } from 'constants/pagination';
// static
import ArrowDownIcon from 'assets/icons/arrow_narrow_down.svg?react';

type PaginationDropdownProps = {
  pageSize: number;
  onPageSizeChange: (value: number) => void;
};

const PaginationDropdown: FC<PaginationDropdownProps> = ({
  pageSize,
  onPageSizeChange,
}) => {
  const handleChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    onPageSizeChange(Number(e.target.value));
  };

  return (
    <div className="pagination-dropdown">
      <label
        className="pagination-dropdown-label"
        htmlFor="pageSize"
      >
        Элементов:
      </label>
      <div className="pagination-dropdown-wrapper">
        <select
          className="pagination-dropdown-select"
          id="pageSize"
          onChange={handleChange}
          value={pageSize}
        >
          {PAGE_SIZE_OPTIONS.map((option) => (
            <option
              key={option}
              className="pagination-dropdown-option"
              value={option}
            >
              {option}
            </option>
          ))}
        </select>
        <ArrowDownIcon className="pagination-dropdown-arrow" />
      </div>
    </div>
  );
};

export default PaginationDropdown;
