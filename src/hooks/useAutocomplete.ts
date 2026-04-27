import { useQuery } from "@tanstack/react-query";

import { searchMovies } from "../services/moviesApi";

type AutocompleteParams = {
  query: string;
};

export const useAutocomplete = ({ query }: AutocompleteParams) => {

  const { data, isLoading } = useQuery({
    queryKey: ["autocomplete", query],
    queryFn: () => searchMovies({ query, page: 1 }),
    enabled: !!query,
    staleTime: 1000 * 30,
  });

  return {
    items: data?.results.slice(0, 5) || [],
    isLoading,
  };
};