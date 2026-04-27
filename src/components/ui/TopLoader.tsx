import React from "react";

type TopLoaderProps = {
  isLoading: boolean;
};

const TopLoader: React.FC<TopLoaderProps> = ({ isLoading }) => {
  return (
    <div
      className={`
        fixed top-0 left-0 h-[3px] bg-purple-500 z-[9999]
        transition-all duration-300
        ${isLoading ? "w-full opacity-100" : "w-0 opacity-0"}
      `}
    />
  );
};

export default TopLoader;
