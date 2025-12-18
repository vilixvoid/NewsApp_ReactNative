import { api } from './axiosInstance';

export const getSources = (category: string, q = '', page = 1) =>
  api.get('/top-headlines/sources', {
    params: { category, q, page },
  });

export const getArticles = (
  source: string,
  q = '',
  page = 1,
) =>
  api.get('/everything', {
    params: { sources: source, q, page, pageSize: 10 },
  });
