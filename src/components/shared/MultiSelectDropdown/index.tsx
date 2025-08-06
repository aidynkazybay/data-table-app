// libraries
import { type ChangeEvent, type FC, useState } from 'react';
// components
import ErrorMessage from 'components/shared/ErrorMessage';
import MultiSelectDropdownOption
  from 'components/shared/MultiSelectDropdown/Option';
// helpers
import { getLabel } from 'helpers/getLabel';
// hooks
import { useClickOutside } from 'hooks/useClickOutside';
// types
import type { DropdownOption } from 'types/filter';

type MultiSelectDropdownProps = {
  name: string;
  options: DropdownOption[];
  value: string[];
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
};

const MultiSelectDropdown: FC<MultiSelectDropdownProps> = ({
  name,
  options,
  value,
  onChange,
  error,
  touched,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useClickOutside(() => setIsOpen(false));

  return (
    <div ref={dropdownRef} className="multi-select-dropdown">
      <button
        className="multi-select-dropdown-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        type="button"
      >
        {getLabel(value)}
      </button>

      {isOpen && (
        <div className="multi-select-dropdown-options">
          {options.map((option) => (
            <MultiSelectDropdownOption
              key={option.value}
              isSelected={value.includes(option.value)}
              name={name}
              onChange={onChange}
              option={option}
            />
          ))}
        </div>
      )}

      {touched && error && <ErrorMessage error={error} />}
    </div>
  );
};

export default MultiSelectDropdown;
