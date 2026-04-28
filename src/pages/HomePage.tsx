import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { useDebounce } from "../hooks/useDebounce";

import Header from "../components/layout/Header";
import SearchSection from "../features/search/components/SearchSection";
import MoviesSection from "../features/movies/components/MoviesSection";
import { getPopularMovies, searchMovies } from "../services/moviesApi";
import TopLoader from "../components/ui/TopLoader";
import { SEARCH, UI } from "../constants";

const HomePage: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const debouncedQuery = useDebounce(query, UI.DEBOUNCE_DELAY);
  const isSearchMode = debouncedQuery.length >= SEARCH.MIN_QUERY_LENGTH;

  const popularQuery = useQuery({
    queryKey: ["popular", page],
    queryFn: () => getPopularMovies(page),
    refetchOnWindowFocus: false
  });

  const searchQuery = useQuery({
    queryKey: ['movies', debouncedQuery, page],
    queryFn: () =>
      searchMovies({
        query: debouncedQuery,
        page: page,
      }),
    enabled: !isSearchMode,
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

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

 const handlePageChange = (newPage: number) => {
  setPage((prev) => (prev === newPage ? prev : newPage));
};

  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="max-w-6xl p-4 mx-auto sm:p-8">
        <Header />
        <TopLoader isLoading={isFetching} />
        <SearchSection query={query} debouncedQuery={debouncedQuery} onChange={handleSearchChange} />
        <MoviesSection
          isSearchMode={isSearchMode}
          movies={data?.results || []}
          total={data?.total_results || 0}
          loading={isLoading}
          currentPage={page}
          totalPages={data?.total_pages || 1}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default HomePage;