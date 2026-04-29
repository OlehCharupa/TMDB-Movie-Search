import type { SearchMovieParams, MovieResponse } from "../types/api";
import type { Country, Genre, Language, MovieDetails } from "../types/movie";
import { apiClient } from "./apiClient";

export const getPopularMovies = async (page: number = 1, language: string = "en-US"): Promise<MovieResponse> => {
  const { data } = await apiClient.get("movie/popular", { params: { page, language } })

  return data
}

export const searchMovies = async (
  {
    query,
    page,
    language,
    year,
    region,
    primaryReleaseYear,
    includeAdult
  }: SearchMovieParams): Promise<MovieResponse> => {
  const { data } = await apiClient.get("search/movie", {
    params: {
      query,
      page,
      language,
      year: year || undefined,
      primary_release_year: primaryReleaseYear || undefined,
      region: region || undefined,
      include_adult: includeAdult,
    }
  })

  return data
}

export const getGenres = async (): Promise<Genre[]> => {
  const { data } = await apiClient.get("/genre/movie/list");
  return data.genres;
};

export const getLanguages = async (): Promise<Language[]> => {
  const { data } = await apiClient.get("/configuration/languages");
  return data;
};

export const getCountries = async (): Promise<Country[]> => {
  const { data } = await apiClient.get("/configuration/countries");
  return data;
};

export const getPrimaryTranslations = async (): Promise<string[]> => {
  const { data } = await apiClient.get("/configuration/primary_translations");
  return data;
};

export const getMovieDetails = async (
  id: number,
  language: string
): Promise<MovieDetails> => {
  const { data } = await apiClient.get(`/movie/${id}`, {
    params: {
      language,
    },
  });

  return data;
};