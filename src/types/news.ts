// src/types/news.ts

export interface Category {
  id: string;
  name: string;
}

export interface Source {
  id: string;
  name: string;
  description: string;
}

export interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: {
    id: string;
    name: string;
  };
}
