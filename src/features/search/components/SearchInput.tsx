import React from "react";
import { FiSearch } from "react-icons/fi";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  isLoading?: boolean;
  onFocus: (value: boolean) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, isLoading = false, onChange, onFocus }) => {
  return (
    <div className="relative">

      <input
        id="movieSearch"
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for movie..."
        className="w-full px-6 py-4 text-lg transition-all bg-white border-2 border-gray-200 outline-none max-w- rounded-xl focus:border-purple-500"
        autoComplete="off"
        onFocus={() => onFocus(true)}
        onBlur={() => setTimeout(() => onFocus(false), 150)}
      />

      <div className="absolute text-gray-400 -translate-y-1/2 right-4 top-1/2">
        {isLoading ? (
          <AiOutlineLoading3Quarters color="#a855f7" className="animate-spin size-6" />
        ) : (
          <FiSearch className="stroke-purple-500 size-6"/>
        )}
      </div>
    </div>
  )
}

export default SearchInput;