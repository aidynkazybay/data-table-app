export const getLabel = (selected: string[] = []) => {
  if (selected.length === 0) {
    return 'Выбрать...';
  }

  return `${selected.length} выбрано`;
};
