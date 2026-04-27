import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import { useDebounce } from "../hooks/useDebounce";

import Header from "../components/layout/Header";
import SearchSection from "../features/search/components/SearchSection";
import MoviesSection from "../features/movies/components/MoviesSection";
import { searchMovies } from "../services/moviesApi";

const HomePage: React.FC = () => {
  const [query, setQuery] = useState<string>('');

  const debounceQuery = useDebounce(query, 500)

  const { data, isLoading } = useQuery({
    queryKey: ['movies', debounceQuery],
    queryFn: () => searchMovies({ query: debounceQuery }),
    enabled: !!debounceQuery
  })

  return (
    <div className="min-h-screen bg-black bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      <div className="max-w-6xl px-4 py-8 mx-auto">
        <Header />

        <SearchSection query={query} onChange={setQuery} />

        <MoviesSection
          movies={data?.results || []}
          total={data?.total_results || 0}
          loading={isLoading}
        />
      </div>
    </div>
  );
};

export default HomePage;