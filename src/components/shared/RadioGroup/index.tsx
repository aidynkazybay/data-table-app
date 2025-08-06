// libraries
import type { ChangeEvent, FC } from 'react';
// components
import ErrorMessage from 'components/shared/ErrorMessage';
// types
import type { RadioOption } from 'types/filter';

type RadioGroupProps = {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  touched?: boolean;
};

const RadioGroup: FC<RadioGroupProps> = ({
  name,
  options,
  value,
  onChange,
  error,
  touched,
}) => (
  <div className="radio-group">
    {options.map(({ label, value: optionValue }) => (
      <label key={optionValue} className="radio-group-label">
        <input
          checked={value === optionValue}
          className="radio-group-input"
          name={name}
          onChange={onChange}
          type="radio"
          value={optionValue}
        />
        <span className="radio-group-checkmark" />
        {label}
      </label>
    ))}

    {touched && error && <ErrorMessage error={error} />}
  </div>
);

export default RadioGroup;
