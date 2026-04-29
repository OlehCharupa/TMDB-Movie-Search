import type { Movie } from "./movie";

export type SearchMovieParams = {
  query: string;
  page?: number;
  language?: string;
  includeAdult?: boolean;
  year?: string;
  primaryReleaseYear?: string;
  region?: string;
};

export type MovieResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}


