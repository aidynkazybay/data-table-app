// libraries
import type { ChangeEvent, FC } from 'react';
// types
import type { DropdownOption } from 'types/filter';

type MultiSelectDropdownOptionProps = {
  option: DropdownOption;
  name: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  isSelected: boolean;
};

const MultiSelectDropdownOption: FC<MultiSelectDropdownOptionProps> = ({
  option,
  name,
  onChange,
  isSelected,
}) => (
  <label className="multi-select-dropdown-option" htmlFor={option.value}>
    <input
      checked={isSelected}
      className="multi-select-dropdown-input"
      id={option.value}
      name={name}
      onChange={onChange}
      type="checkbox"
      value={option.value}
    />
    <span className="multi-select-dropdown-checkmark" />
    {option.label}
  </label>
);

export default MultiSelectDropdownOption;
