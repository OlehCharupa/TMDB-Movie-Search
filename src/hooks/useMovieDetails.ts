import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "../services/moviesApi";

export const useMovieDetails = (
  id: number | null,
  language: string
) => {
  return useQuery({
    queryKey: ["movie-details", id, language],
    queryFn: () => getMovieDetails(id!, language),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};