import React from "react";

type GenresListProps = {
  genreIds: number[];
  genresMap: Map<number, string>;
};

const GenresList: React.FC<GenresListProps> = ({
  genreIds = [],
  genresMap,
}) => {
  if (genreIds.length === 0) return null;
  
  const names = genreIds
    .map((id) => genresMap.get(id))
    .filter(Boolean);

  if (names.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1 mt-2">
      {names.map((name) => (
        <span
          key={name}
          className="bg-purple-100 text-purple-600 text-xs px-2 py-0.5 rounded-full"
        >
          {name}
        </span>
      ))}
    </div>
  );
};

export default GenresList;