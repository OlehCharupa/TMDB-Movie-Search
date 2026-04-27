import React from "react";

import { useGenres } from "../../../hooks/useGenres";

import type { Movie } from "../../../types/movie";
import GenresList from "../../../components/ui/GenresList";

interface MovieCardProps {
  movie: Movie;
  onClick?: (movie: Movie) => void;
};

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick }) => {
  const { genresMap } = useGenres();

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "—";

  return (
    <div
      onClick={() => onClick?.(movie)}
      className="overflow-hidden transition-all bg-white shadow-md cursor-pointer rounded-xl duration-200 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1"
    >
      {/* Poster */}
      <div className="relative w-full h-[400px] bg-gray-200">
        {movie.poster_path ? (
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
            className="object-cover w-full h-full"
          />
        ) : (
          <div className="flex items-center justify-center h-full text-4xl opacity-30">
            🎬
          </div>
        )}

        {/* Rating */}
        <div className="absolute px-2 py-1 text-sm font-semibold text-white bg-purple-600 rounded-md top-2 right-2">
          {movie.vote_average.toFixed(1)}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="mb-1 text-lg font-semibold sm:text-base line-clamp-2">
          {movie.title}
        </h3>

        <div className="mb-2 text-sm text-purple-600">{year}</div>

        <p className="text-sm text-gray-600 line-clamp-3">
          {movie.overview || "No description available."}
        </p>

        <GenresList
          genreIds={movie.genre_ids}
          genresMap={genresMap}
        />
      </div>
    </div>
  );
};

export default MovieCard;