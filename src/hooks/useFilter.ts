// libraries
import { useState } from 'react';
// constants
import { INITIAL_FILTERS } from 'constants/filters';
// types
import type { Filters } from 'types/filter';

type UseFilterReturn = {
  filters: Filters;
  handleFilterSubmit: (values: Filters) => void;
};

export const useFilter = (onSubmit: (filters: Filters) => void): UseFilterReturn => {
  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS);

  const handleFilterSubmit = (values: Filters): void => {
    const newFilters: Filters = {
      fullName: values.fullName.trim(),
      status: values.status.length > 0
        ? values.status
        : INITIAL_FILTERS.status,
      category: values.category.length > 0
        ? values.category
        : INITIAL_FILTERS.category,
      dateRange: {
        from: values.dateRange.from,
        to: values.dateRange.to,
      },
    };

    setFilters(newFilters);
    onSubmit(newFilters);
  };

  return {
    filters,
    handleFilterSubmit,
  };
};
