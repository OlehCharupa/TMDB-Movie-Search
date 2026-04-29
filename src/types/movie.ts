export type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
  adult?: boolean;
  backdrop_path?: string;
  original_language?: string;
  original_title?: string;
  popularity?: number;
  video?: boolean;
  vote_count?: number;
};

export type Genre = {
  id: number;
  name: string;
}

export type Filters = {
  language: string;
  year?: string;
  primaryReleaseYear?: string;
  region?: string;
  includeAdult: boolean;
};

export type Language = {
  iso_639_1: string;
  english_name: string;
  name: string;
};

export type Country = {
  iso_3166_1: string;
  english_name: string;
  native_name: string;
};

export type MovieDetails = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  runtime: number;
  vote_average: number;
  genres: Genre[];
};