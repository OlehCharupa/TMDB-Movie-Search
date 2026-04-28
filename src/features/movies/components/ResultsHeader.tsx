import React from "react";

interface ResultsHeaderProps {
  isSearchMode: boolean;
  total: number;
};

const ResultsHeader: React.FC<ResultsHeaderProps> = ({ isSearchMode, total }) => {
  return (
    <div className="flex flex-col items-center justify-between gap-2 mb-6 text-center sm:flex-row sm:text-left">
      <h2 className="text-xl font-semibold text-gray-800">
        {isSearchMode ? "Search Results" : "Popular Movies"}
      </h2>

      <span className="font-medium text-purple-600">
        {total} movies found
      </span>
    </div>
  );
};

export default ResultsHeader;