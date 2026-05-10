import React, { useCallback, useEffect, useState } from "react";

import { useLanguageOptions } from "../../../hooks/useLanguageOptions";
import { useDebounce } from "../../../hooks/useDebounce";

import type { Filters } from "../../../types/movie";
import { CURRENT_YEAR, DEFAULT_FILTERS } from "../../../constants";
import { isValidYear } from "../../../utils/validation";
import FilterInput from "./FilterInput";

type Props = {
  filters: Filters;
  onChange: (filters: Filters) => void;
};

const FiltersPanel: React.FC<Props> = ({ filters, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const languageOptions = useLanguageOptions();
  const [localFilters, setLocalFilters] = useState(filters);

  const debouncedFilters = useDebounce(localFilters, 500);

  useEffect(() => {
    const valid =
      isValidYear(debouncedFilters.year) &&
      isValidYear(debouncedFilters.primaryReleaseYear);

    if (valid) {
      onChange(debouncedFilters);
    }
  }, [debouncedFilters, onChange]);

  const updateFilter = <K extends keyof Filters>(
    key: K,
    value: Filters[K]
  ) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

const handleReset = useCallback(() => {
  setLocalFilters(DEFAULT_FILTERS);
  onChange(DEFAULT_FILTERS);
}, [onChange]);

  return (
    <div className="mb-4 transition ">

      {/* Toggle */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 text-sm font-medium transition text-[#764ba2]"
      >
        <span className={`transition-all duration-500 ${isOpen ? "rotate-180 " : ""}`}>
          🔽
        </span>
        Advanced Search Options
      </button>

      {/* Content */}
      <div
        className={`overflow-hidden transition-all duration-1000 ${isOpen ? "max-h-480px opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="grid grid-cols-1 gap-4 p-4 mt-4 rounded-xl sm:grid-cols-2 md:grid-cols-3">

          {/* Language */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Language
            </label>
            <select
              id="language"
              value={filters.language || "en-US"}
              onChange={(e) => updateFilter("language", e.target.value)}
              className="w-full h-12 px-4 text-sm transition-all bg-white border-2 border-gray-200 shadow-sm rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
            >
              {languageOptions.map((opt, index) => (
                <option key={`${opt.languageCode}-${index}`} value={opt.languageCode}>
                  {opt.countryLanguage}
                </option>
              ))}
            </select>
          </div>

          {/* Primary Release Year */}
          <FilterInput
            label="Release Year"
            type="number"
            value={localFilters.primaryReleaseYear || ""}
            onChange={(e) =>
              updateFilter("primaryReleaseYear", e.target.value)
            }
            error={
              !isValidYear(localFilters.primaryReleaseYear)
                ? `Year must be between 1900 and ${CURRENT_YEAR}`
                : undefined
            }
          />

          {/* Year */}
          <FilterInput
            label="Year"
            type="number"
            value={localFilters.year || ""}
            onChange={(e) =>
              updateFilter("year", e.target.value)
            }
            error={
              !isValidYear(localFilters.year)
                ? `Year must be between 1900 and ${CURRENT_YEAR}`
                : undefined
            }
          />

          {/* Region */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Region
            </label>
            <select
              id="region"
              value={filters.region || ""}
              onChange={(e) => updateFilter("region", e.target.value)}
              className="w-full h-12 px-4 text-sm transition-all bg-white border-2 border-gray-200 shadow-sm rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
            >
              <option value="">All Regions</option>
              {languageOptions.map((opt, index) => (
                <option key={`${opt.countryCode}-${index}`} value={opt.countryCode}>
                  {opt.countryName}
                </option>
              ))}
            </select>
          </div>

          {/* Adult */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Content Filter
            </label>
            <div className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                id="includeAdult"
                checked={!!filters.includeAdult}
                className="w-5 h-5 cursor-pointer accent-purple-500"
                onChange={(e) => updateFilter("includeAdult", e.target.checked)}
              />
              <label htmlFor="includeAdult" className="cursor-pointer">Include Adult Content</label>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="px-6 py-2 mt-2 text-sm font-medium text-purple-600 transition-all bg-purple-100 rounded-full shadow-sm hover:bg-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            Reset Options
          </button>
        </div>
      </div>
    </div>
  );
};

export default FiltersPanel;