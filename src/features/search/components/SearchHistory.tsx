import React from "react";

type Props = {
  history: string[];
  onSelect: (value: string) => void;
};

const SearchHistory: React.FC<Props> = ({ history, onSelect }) => {
  if (!history.length) return null;

  return (
    <div className="absolute left-0 right-0 z-10 p-2 mt-2 bg-white border rounded-lg shadow">
      
      <p className="mb-2 text-xs text-gray-400">
        Recent searches
      </p>

      <div className="flex flex-wrap gap-2">
        {history.map((item) => (
          <button
            key={item}
            onClick={() => onSelect(item)}
            className="px-2 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;