import React from "react";

import { useGenres } from "../../../hooks/useGenres";

import type { Movie } from "../../../types/movie";
import GenresList from "../../../components/ui/GenresList";

type AutocompleteDropdownProps = {
  isOpen: boolean;
  items: Movie[];
  isLoading: boolean;
  onSelect: (movie: Movie) => void;
};

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w92";

const AutocompleteDropdown: React.FC<AutocompleteDropdownProps> = ({
  isOpen,
  items,
  isLoading,
  onSelect,
}) => {
  const { genresMap } = useGenres();

  if (!isOpen || items.length === 0) return null;

  if (isLoading) {
    return (
      <div className="absolute left-0 right-0 flex justify-center p-4 mt-2 bg-white shadow-lg top-full rounded-xl">
        <div className="w-5 h-5 border-2 border-purple-500 rounded-full border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-lg max-h-72 overflow-y-auto mt-2 border border-purple-200 z-[10002]">
      {items.map((movie) => {
        const year = movie.release_date
          ? new Date(movie.release_date).getFullYear()
          : "";

        return (
          <div
            key={movie.id}
            onClick={() => onSelect(movie)}
            className="flex items-center gap-4 px-4 py-3 border-b cursor-pointer last:border-none hover:bg-gray-100"
          >
            <div className="w-10 overflow-hidden bg-gray-200 rounded h-14 shrink-0">
              {movie.poster_path && (
                <img
                  src={`${IMAGE_BASE_URL}${movie.poster_path}`}
                  alt={movie.title}
                  className="object-cover w-full h-full"
                />
              )}
            </div>

            <div className="">
              <h4 className="text-sm font-semibold">
                {movie.title}
              </h4>
              <p className="text-xs text-gray-500">
                {year}
              </p>
              <GenresList
                genreIds={movie.genre_ids}
                genresMap={genresMap}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AutocompleteDropdown;