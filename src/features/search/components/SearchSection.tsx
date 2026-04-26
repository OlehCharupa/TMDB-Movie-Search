import React from "react";
import SearchInput from "./SearchInput";
import AutocompleteDropdown from "./AutocompleteDropdown";

interface SearchSectionProps {
  query: string;
  onChange: (value: string) => void;
};

const SearchSection: React.FC<SearchSectionProps> = ({ query, onChange }) => {
  return (
    <section className="bg-white/95 backdrop-blur-md rounded-2xl p-6 mb-8 shadow-lg border border-white/20 relative z-[100]">
      <div className="relative max-w-xl mx-auto z-[10000]">
        <SearchInput value={query} onChange={onChange} />

        {/* Поки що без логіки */}
        <AutocompleteDropdown isOpen={false} items={[]} />
      </div>
    </section>
  );
};

export default SearchSection;