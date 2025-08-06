// libraries
import { type Dispatch, type SetStateAction, useCallback } from 'react';
// api
import { fetchData } from 'api/fetchData';
// constants
import { INITIAL_SORT_CONFIG } from 'constants/filters';
// helpers
import { formatISODate } from 'helpers/formatDate';
// types
import type { Data, LoadDataParams } from 'types/data';
import type { ApiResponse, FetchParams } from 'types/fetch';

type UseLoadDataReturn = {
  loadData: (params: LoadDataParams) => Promise<ApiResponse | null>;
};

export const useLoadData = (
  setData: Dispatch<SetStateAction<Data[]>>,
): UseLoadDataReturn => {
  const loadData = useCallback(
    async ({
      filters, page, pageSize, sortConfig,
    }: LoadDataParams): Promise<ApiResponse> => {
      const params: FetchParams = {
        filters,
        sort: sortConfig ?? INITIAL_SORT_CONFIG,
        pagination: { page, pageSize },
      };

      try {
        const response: ApiResponse = await fetchData(params);

        const formattedData = response.data.map((item) => (
          {
            ...item,
            date: formatISODate(item.date),
          }
        ));

        setData(formattedData);

        return response;
      } catch (error) {
        throw new Error(`Ошибка при загрузке данных: ${error}`);
      }
    },
    [setData],
  );

  return { loadData };
};
