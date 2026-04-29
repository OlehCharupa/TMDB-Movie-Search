import { useQuery } from "@tanstack/react-query";

import { searchMovies } from "../services/moviesApi";
import { SEARCH, UI } from "../constants";

type AutocompleteParams = {
  query: string;
};

export const useAutocomplete = ({ query }: AutocompleteParams) => {

  const { data, isLoading } = useQuery({
    queryKey: ["autocomplete", query],
    queryFn: () => searchMovies({ query, page: 1 }),
    enabled: query.length >= SEARCH.MIN_QUERY_LENGTH,
    staleTime: 1000 * 30,
  });

  return {
    items: data?.results.slice(0, UI.AUTOCOMPLETE_LIMIT) || [],
    isLoading,
  };
};