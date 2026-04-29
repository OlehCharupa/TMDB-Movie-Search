import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { useDebounce } from "../hooks/useDebounce";

import Header from "../components/layout/Header";
import SearchSection from "../features/search/components/SearchSection";
import MoviesSection from "../features/movies/components/MoviesSection";
import { getPopularMovies, searchMovies } from "../services/moviesApi";
import TopLoader from "../components/ui/TopLoader";
import { DEFAULT_FILTERS, SEARCH, UI } from "../constants";
import type { Filters } from "../types/movie";
import MovieModal from "../features/movies/components/MovieModal";
import { getSearchHistory, saveSearchHistory } from "../utils/searchHistory";

const HomePage: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [history, setHistory] = useState<string[]>(() => getSearchHistory());
  const debouncedQuery = useDebounce(query, UI.DEBOUNCE_DELAY);
  const isSearchMode = debouncedQuery.length >= SEARCH.MIN_QUERY_LENGTH;
  const hasFilters =
    !!filters.year ||
    !!filters.primaryReleaseYear ||
    !!filters.region ||
    filters.includeAdult ||
    filters.language !== DEFAULT_FILTERS.language;

  const popularQuery = useQuery({
    queryKey: ["popular", page],
    queryFn: () => getPopularMovies(page),
    refetchOnWindowFocus: false,
  });

  const searchQuery = useQuery({
    queryKey: ['movies', debouncedQuery, page, JSON.stringify(filters)],
    queryFn: () =>
      searchMovies({
        query: debouncedQuery,
        page: page,
        ...filters
      }),
    enabled: isSearchMode || (isSearchMode && hasFilters),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  })

  const data =
    isSearchMode
      ? searchQuery.data
      : popularQuery.data;

  const isLoading =
    isSearchMode
      ? searchQuery.isLoading
      : popularQuery.isLoading;

  const isFetching =
    isSearchMode
      ? searchQuery.isFetching
      : popularQuery.isFetching;

      const isError =
  isSearchMode
    ? searchQuery.isError
    : popularQuery.isError;

const refetch =
  isSearchMode
    ? searchQuery.refetch
    : popularQuery.refetch;

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);

    if (value.length >= 2) {
      saveSearchHistory(value);

      setHistory((prev) => {
        const updated = [
          value,
          ...prev.filter((q) => q !== value),
        ].slice(0, 5);

        return updated;
      });
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage((prev) => (prev === newPage ? prev : newPage));
  };

  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="max-w-6xl p-4 mx-auto sm:p-8">
        <Header />
        <TopLoader isLoading={isFetching} />
        <SearchSection
          query={query}
          debouncedQuery={debouncedQuery}
          onChange={handleSearchChange}
          filters={filters}
          onFiltersChange={(newFilters) => {
            setFilters(newFilters);
            setPage(1);
          }}
          history={history}
        />
        <MoviesSection
          isSearchMode={isSearchMode}
          movies={data?.results || []}
          total={data?.total_results || 0}
          loading={isLoading}
          currentPage={page}
          totalPages={data?.total_pages || 1}
          onPageChange={handlePageChange}
          onMovieClick={(movieId) => setSelectedMovieId(movieId)}
          isError={isError}
  onRetry={refetch}
        />
        <MovieModal
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
          language={filters.language}
        />
      </div>
    </div>
  );
};

export default HomePage;