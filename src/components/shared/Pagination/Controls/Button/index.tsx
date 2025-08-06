// libraries
import type { FC, ReactNode } from 'react';

import clsx from 'clsx';

type PaginationControlsButtonProps = {
  children: ReactNode;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  className?: string;
};

const PaginationControlsButton: FC<PaginationControlsButtonProps> = ({
  children,
  onClick,
  active = false,
  disabled = false,
  className,
}) => (
  <button
    className={clsx(
      'pagination-button',
      { active, disabled },
      className,
    )}
    disabled={disabled}
    onClick={onClick}
    type="button"
  >
    {children}
  </button>
);

export default PaginationControlsButton;
