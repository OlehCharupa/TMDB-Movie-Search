import React from "react";

const SkeletonCard: React.FC = () => {
  return (
    <div className="overflow-hidden bg-white shadow-md rounded-xl animate-pulse">
      <div className="w-full h-[400px] bg-gray-200" />

      <div className="p-4">
        <div className="w-3/4 h-5 mb-2 bg-gray-200 rounded" />
        <div className="w-1/3 h-4 mb-3 bg-gray-200 rounded" />

        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded" />
          <div className="w-5/6 h-3 bg-gray-200 rounded" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;