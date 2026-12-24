import axios from 'axios';

export const API_URL = process.env.NEXT_PUBLIC_SERVER_URL || '/api';

const getContentType = () => ({
  'Content-Type': 'application/json',
});

export const errorCatch = (error: any): string =>
  error.response && error.response.data
    ? typeof error.response.data.message === 'object'
      ? error.response.data.message[0]
      : error.response.data.message
    : error.message;

export const axiosOptions = {
  baseURL: API_URL,
  headers: getContentType(),
  timeout: 10000,
};

export const AxiosClassic = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

export const getDesignApi = (string: string) => `/design${string}`;
export const getProjectsApi = () => `/projects`;
