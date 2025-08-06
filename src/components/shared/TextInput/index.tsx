// libraries
import type { ChangeEvent, FC } from 'react';
// components
import ErrorMessage from 'components/shared/ErrorMessage';

type TextInputProps = {
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  touched?: boolean;
};

const TextInput: FC<TextInputProps> = ({
  name,
  value,
  onChange,
  placeholder,
  error,
  touched,
}) => (
  <div className="text-input-wrapper">
    <input
      className="text-input"
      name={name}
      onChange={onChange}
      placeholder={placeholder}
      type="text"
      value={value}
    />
    {touched && error && <ErrorMessage error={error} />}
  </div>
);

export default TextInput;
