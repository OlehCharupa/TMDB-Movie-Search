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
  onMovieClick: (movieId: number) => void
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
}) => {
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