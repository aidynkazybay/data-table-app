// libraries
import {
  type ChangeEvent,
  type FC,
  type KeyboardEvent,
  useMemo,
  useRef,
} from 'react';
// components
import ErrorMessage from 'components/shared/ErrorMessage';
// helpers
import { formatDateString } from 'helpers/formatDate';

type DateInputProps = {
  name: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
};

const DateInput: FC<DateInputProps> = ({
  name, label,
  value,
  onChange,
  error,
  touched,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const formattedValue = useMemo(() => formatDateString(value), [value]);

  const handleClick = (): void => {
    const inputEl = inputRef.current;

    if (!inputEl) {
      return;
    }

    if (typeof inputEl.showPicker === 'function') {
      inputEl.showPicker();
    } else {
      inputEl.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div className="date-input-wrapper">
      <div
        className="date-input"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
      >
        <span className="date-input-label">{label}</span>
        <span className="date-input-value">{formattedValue}</span>

        <input
          ref={inputRef}
          className="date-input-field"
          name={name}
          onChange={onChange}
          type="date"
          value={value}
        />
      </div>
      {touched && error && <ErrorMessage error={error} />}
    </div>
  );
};

export default DateInput;
