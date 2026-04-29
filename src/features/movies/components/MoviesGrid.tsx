import React from "react";
import MovieCard from "./MovieCard";
import type { Movie } from "../../../types/movie";

interface MoviesGridProps {
  movies: Movie[];
  onMovieClick?: (movieId: number) => void;
};

const MoviesGrid: React.FC<MoviesGridProps> = ({ movies, onMovieClick }) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={onMovieClick}
        />
      ))}
    </div>
  );
};

export default MoviesGrid;