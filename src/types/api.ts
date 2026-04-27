import type { Movie } from "./movie";

export type SearchMovieParams = {
  query: string;
  page?: number;
  language?: string;
  include_adult?: boolean;
  year?: number;
  primary_release_year?: number;
  region?: string;
};

export type SearchMovieResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

