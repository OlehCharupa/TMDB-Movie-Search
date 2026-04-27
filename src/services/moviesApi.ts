import type { SearchMovieParams, SearchMovieResponse } from "../types/api";
import { apiClient } from "./apiClient";

export const searchMovies = async (
  params: SearchMovieParams): Promise<SearchMovieResponse> => {
  const { data } = await apiClient.get("search/movie", { params })

  return data

}