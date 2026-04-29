import React, { useEffect } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

import { useMovieDetails } from "../../../hooks/useMovieDetails";

import { getImageUrl } from "../../../utils/image";
import { getYear } from "../../../utils/movie";

type MovieModalProps = {
  movieId: number | null;
  onClose: () => void;
  language: string;
};

const MovieModal: React.FC<MovieModalProps> = ({
  movieId,
  onClose,
  language,
}) => {
  const { data, isLoading } = useMovieDetails(movieId, language);

  useEffect(() => {
    if (movieId) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [movieId]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!movieId) return null;

  return (
    <div
      className="fixed inset-0 z-[100000] flex items-center justify-center z-500000 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      aria-modal="true"
        role="dialog"
    >
      <div
        className={`relative w-full max-w-4xl mx-4 ${isLoading || !data ? "bg-transparent justify-center items-center p-8" : "bg-white"
          } rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading || !data ? (
          <AiOutlineLoading3Quarters
            color="#a855f7"
            className="mx-auto animate-spin size-36"
            aria-label="Loading"
          />
        ) : (
          <>
            {data.backdrop_path && (
              <div className="relative flex-shrink-0">
                <img
                  src={getImageUrl(data.backdrop_path, "w780")}
                  className="object-cover w-full h-56"
                  alt={`${data.title} backdrop`}
                />

                <button
                  onClick={onClose}
                  className="absolute flex items-center justify-center w-8 h-8 text-white rounded-full top-4 right-4 bg-black/60"
                >
                  <IoCloseSharp />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto scroll-smooth">
              <div className="flex flex-col gap-6 p-6 md:flex-row">
                <img
                  src={getImageUrl(data.poster_path || "", "w342")}
                  className="w-40 shadow-lg rounded-xl"
                />

                <div className="flex-1">
                  <h2 className="mb-2 text-2xl font-bold">
                    {data.title}
                  </h2>

                  <p className="mb-2 text-gray-500">
                    {getYear(data.release_date)} • {data.runtime} min • ⭐ {data.vote_average}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {data.genres.map((g) => (
                      <span
                        key={g.id}
                        className="px-2 py-1 text-xs text-purple-600 bg-purple-100 rounded-full"
                      >
                        {g.name}
                      </span>
                    ))}
                  </div>

                  <p className="leading-relaxed text-gray-700">
                    {data.overview}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MovieModal;