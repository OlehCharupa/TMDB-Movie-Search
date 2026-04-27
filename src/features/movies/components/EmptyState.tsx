import React from "react";
import { FiFilm } from "react-icons/fi";

const EmptyState: React.FC = () => {
  return (
    <div className="flex flex-col items-center pb-12 text-center text-gray-600">
      <div className="flex items-center justify-center w-32 h-32 mb-4 text-purple-500 bg-purple-100 rounded-full">
        <FiFilm size={70} />
      </div>

      <h3 className="mb-2 text-xl font-semibold text-gray-800">
        No movies found
      </h3>

      <p className="max-w-md">
        Try searching with different keywords or check your spelling.
      </p>
    </div>
  );
};

export default EmptyState;