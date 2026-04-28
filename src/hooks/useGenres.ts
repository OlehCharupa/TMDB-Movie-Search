import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getGenres } from "../services/moviesApi";
import type { Genre } from "../types/movie";

export const useGenres = () => {
  const { data } = useQuery<Genre[]>({
    queryKey: ["genres"],
    queryFn: getGenres,
    staleTime: 1000 * 60 * 60,
  });

  const map = useMemo(
  () => new Map(data?.map((g) => [g.id, g.name])),
  [data]
);

  return {
    genresMap: map,
  };
};