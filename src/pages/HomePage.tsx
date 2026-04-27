import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { useDebounce } from "../hooks/useDebounce";

import Header from "../components/layout/Header";
import SearchSection from "../features/search/components/SearchSection";
import MoviesSection from "../features/movies/components/MoviesSection";
import { getPopularMovies, searchMovies } from "../services/moviesApi";
import TopLoader from "../components/ui/TopLoader";

const HomePage: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const debouncedQuery = useDebounce(query, 500)

  const popularQuery = useQuery({
    queryKey: ["popular", page],
    queryFn: () => getPopularMovies(page),
  });

  const searchQuery = useQuery({
    queryKey: ['movies', debouncedQuery, page],
    queryFn: () =>
      searchMovies({
        query: debouncedQuery,
        page: page,
      }),
    enabled: !!debouncedQuery,
    staleTime: 5 * 60 * 1000
  })

  const data =
    debouncedQuery.length >= 2
      ? searchQuery.data
      : popularQuery.data;

  const isLoading =
    debouncedQuery.length >= 2
      ? searchQuery.isLoading
      : popularQuery.isLoading;

  const isFetching =
    debouncedQuery.length >= 2
      ? searchQuery.isFetching
      : popularQuery.isFetching;

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const handlePageChange = (newPage: number) => {
    if (newPage !== page) setPage(newPage);
  };

  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="max-w-6xl p-4 mx-auto sm:p-8">
        <Header />

        <SearchSection query={query} debouncedQuery={debouncedQuery} onChange={handleSearchChange} />
        <TopLoader isLoading={isFetching} />
        <MoviesSection
          isSearchResult={debouncedQuery.length >= 2}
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