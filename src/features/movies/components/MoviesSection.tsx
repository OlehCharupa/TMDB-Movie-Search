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
  isSearchMode: boolean;
  onPageChange: (value: number) => void;
  onMovieClick: (movieId: number) => void;
  isError: boolean;
  onRetry: () => void;
};

const MoviesSection: React.FC<MoviesSectionProps> = ({
  movies,
  total,
  loading,
  currentPage,
  totalPages,
  isSearchMode,
  onPageChange,
  onMovieClick,
  isError,
  onRetry
}) => {
  if (isError) {
  return (
    <div className="w-full p-6 py-10 mb-8 text-center border shadow-lg bg-white/95 backdrop-blur-md rounded-2xl border-white/20">
      <p className="mb-4 text-red-500">
        Failed to load movies 😢
      </p>

      <button
        onClick={onRetry}
        className="px-4 py-2 text-white bg-purple-600 rounded hover:bg-purple-700"
      >
        Try again
      </button>
    </div>
  );
}
  return (
    <section className="p-4 border shadow-lg sm:p-6 bg-white/95 backdrop-blur-md rounded-2xl border-white/20">
      <ResultsHeader isSearchMode={isSearchMode} total={total} />

      {loading ? (
        <SkeletonGrid />
      ) : movies.length === 0 ? (
        <EmptyState />
      ) : (
        <MoviesGrid movies={movies} onMovieClick={onMovieClick} />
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