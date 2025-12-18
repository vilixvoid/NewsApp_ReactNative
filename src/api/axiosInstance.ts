import axios from 'axios';
import { BASE_URL, NEWS_API_KEY } from '@env';

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: {
    apiKey: NEWS_API_KEY,
  },
});
