import React, { useState, useRef } from "react";

import { useClickOutside } from "../../../hooks/useClickOutside";
import { useAutocomplete } from "../../../hooks/useAutocomplete";

import SearchInput from "./SearchInput";
import AutocompleteDropdown from "./AutocompleteDropdown";
import type { Filters, Movie } from "../../../types/movie";
import FiltersPanel from "../../filters/components/FiltersPanel";
import SearchHistory from "./SearchHistory";

type SearchSectionProps = {
  query: string;
  debouncedQuery: string;
  history: string[];
  onChange: (value: string) => void;
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
};

const SearchSection: React.FC<SearchSectionProps> = ({
  query,
  debouncedQuery,
  filters,
  history,
  onFiltersChange,
  onChange
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const showHistory = isFocused && query.length === 0 && history.length > 0;
  const showAutocomplete = query.length >= 2;

  const { items, isLoading } = useAutocomplete({ query: debouncedQuery })
  useClickOutside(ref as React.RefObject<HTMLDivElement>, () => setIsOpen(false));

  const handleSelect = (movie: Movie) => {
    onChange(movie.title)
    setIsOpen(false)
  }

  return (
    <section className="bg-white/95 backdrop-blur-md rounded-2xl p-6 mb-8 shadow-lg border border-white/20 relative z-[100]">
      <div ref={ref} className="relative max-w-xl mx-auto z-[10000]">
        <SearchInput
          value={query}
          onChange={(value) => {
            onChange(value)
            setIsOpen(true)
          }}
          isLoading={isLoading}
          onFocus={setIsFocused}
        />

        {showHistory && history.length > 0 && (
          <SearchHistory
            history={history}
            onSelect={onChange}
          />
        )}

        {showAutocomplete && (<AutocompleteDropdown
          isOpen={isOpen}
          items={items}
          onSelect={handleSelect}
          isLoading={isLoading}
        />)}


      </div>
      <div className="h-px my-4 bg-gray-300/50" />
      <FiltersPanel
        filters={filters}
        onChange={onFiltersChange}
      />
    </section>
  );
};

export default SearchSection;