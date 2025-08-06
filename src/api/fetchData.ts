// libraries
import axios from 'axios';
// constants
import { API_URL } from 'constants/api';
// types
import type { ApiResponse, FetchParams } from 'types/fetch';

export const fetchData = async (params: FetchParams): Promise<ApiResponse> => {
  try {
    const response = await axios.post(API_URL, params);

    return response.data;
  } catch (error) {
    throw new Error(`Не удалось загрузить данные: ${error}`);
  }
};
