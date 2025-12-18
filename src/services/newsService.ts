import { api } from '../api/axiosInstance';


export const getSources = (
  category: string,
  query: string,
  page: number
) => {
  return api.get('/top-headlines/sources', {
    params: {
      category,
      q: query,
      page,
      pageSize: 10,
    },
  });
};

export const getArticles = (
  source: string,
  query: string,
  page: number
) => {
  return api.get('/everything', {
    params: {
      sources: source,
      q: query,
      page,
      pageSize: 10,
    },
  });
};

export default api