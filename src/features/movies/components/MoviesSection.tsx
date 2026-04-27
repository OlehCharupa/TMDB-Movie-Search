import React from "react";

import type { Movie } from "../../../types/movie";
import MoviesGrid from "./MoviesGrid";
import ResultsHeader from "./ResultsHeader";
import EmptyState from "./EmptyState";
import SkeletonGrid from "./SkeletonGrid";
import Pagination from "./Pagination";

type MoviesSectionProps = {
  movies: Movie[];
  total: number;
  loading: boolean;
  currentPage: number;
  totalPages: number;
  isSearchResult: boolean;
  onPageChange: (value: number) => void;
};

const MoviesSection: React.FC<MoviesSectionProps> = ({
  movies,
  total,
  loading,
  currentPage,
  totalPages,isSearchResult,
  onPageChange,
}) => {
  return (
    <section className="p-4 border shadow-lg sm:p-6 bg-white/95 backdrop-blur-md rounded-2xl border-white/20">
      <ResultsHeader isSearchResult={isSearchResult} total={total} />

      {loading ? (
        <SkeletonGrid />
      ) : movies.length === 0 ? (
        <EmptyState />
      ) : (
        <MoviesGrid movies={movies} />
      )}
      <Pagination
        page={currentPage}
        totalPages={totalPages}
        onChange={onPageChange}
      />
    </section>
  );
};

export default MoviesSection;