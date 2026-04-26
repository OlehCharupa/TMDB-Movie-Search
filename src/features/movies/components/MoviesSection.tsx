import React from "react";

import type { Movie } from "../../../types/movie";
import MoviesGrid from "./MoviesGrid";
import ResultsHeader from "./ResultsHeader";
import EmptyState from "./EmptyState";

interface MoviesSectionProps {
  movies: Movie[];
  total: number;
  loading: boolean;
};

const MoviesSection: React.FC<MoviesSectionProps> = ({
  movies,
  total,
  loading,
}) => {
  return (
    <section className="p-6 border shadow-lg bg-white/95 backdrop-blur-md rounded-2xl border-white/20">
      <ResultsHeader total={total} />

      {loading ? (
        <div className="py-10 text-center">Loading...</div>
      ) : movies.length === 0 ? (
        <EmptyState />
      ) : (
        <MoviesGrid movies={movies} />
      )}
    </section>
  );
};

export default MoviesSection;