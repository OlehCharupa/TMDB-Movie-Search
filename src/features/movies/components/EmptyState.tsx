import React from "react";

const EmptyState: React.FC = () => {
  return (
    <div className="py-16 text-center text-gray-600">
      <h3 className="mb-2 text-xl font-semibold text-gray-800">
        No movies found
      </h3>
      <p>
        Try searching with different keywords or check your spelling.
      </p>
    </div>
  );
};

export default EmptyState;