// libraries
import type { FC } from 'react';

type ErrorMessageProps = {
  error: string;
};

const ErrorMessage: FC<ErrorMessageProps> = ({ error }) => (
  <div className="error">
    {error}
  </div>
);

export default ErrorMessage;
