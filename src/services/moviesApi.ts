import type { SearchMovieParams, MovieResponse } from "../types/api";
import { apiClient } from "./apiClient";

export const getPopularMovies = async (page: number = 1, language: string = "en-US"): Promise<MovieResponse> => {
  const { data } = await apiClient.get("movie/popular", { params: { page, language } })

  return data
}

export const searchMovies = async (
  params: SearchMovieParams): Promise<MovieResponse> => {
  const { data } = await apiClient.get("search/movie", { params })

  return data
}

export const getGenres = async () => {
  const { data } = await apiClient.get("/genre/movie/list");
  return data.genres;
};