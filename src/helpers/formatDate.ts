export const formatISODate = (isoDate: string): string => {
  const [
    year,
    month,
    day,
  ] = isoDate.split('-');

  return `${day}-${month}-${year}`;
};

export const formatDateString = (value: string, locale = 'ru-RU'): string => {
  if (!value) {
    return '';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return date.toLocaleDateString(locale);
};
