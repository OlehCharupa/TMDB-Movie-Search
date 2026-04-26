import React from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({value, onChange}) => {
  return (
    <input
      id="movieSearch"
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search for movie..."
      className="w-full px-6 py-4 text-lg transition-all bg-white border-2 border-gray-200 outline-none max-w- rounded-xl focus:border-purple-500"
    />
  )
}

export default SearchInput;