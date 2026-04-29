import React, { useCallback, useState } from "react";
import type { Filters } from "../../../types/movie";
import { DEFAULT_FILTERS } from "../../../constants";
import { useLanguageOptions } from "../../../hooks/useLanguageOptions";

type Props = {
  filters: Filters;
  onChange: (filters: Filters) => void;
};

const FiltersPanel: React.FC<Props> = ({ filters, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const languageOptions = useLanguageOptions();

  const handleFiltersChange = useCallback(
    (newFilters: Partial<Filters>) => {
      onChange({ ...filters, ...newFilters });
    },
    [filters, onChange]
  );

  const handleReset = useCallback(() => onChange(DEFAULT_FILTERS), [onChange]);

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
        className={`overflow-hidden transition-all duration-1000 ${
          isOpen ? "max-h-480px opacity-100" : "max-h-0 opacity-0"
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
              onChange={(e) => handleFiltersChange({ language: e.target.value })}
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
          <div>
            <label className="block mb-1 text-sm font-medium">
              Release Year
            </label>
            <input
              id="primaryReleaseYear"
              type="number"
              min="1900"
              max="2030"
              value={filters.primaryReleaseYear || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "" || /^\d{4}$/.test(value)) {
                  handleFiltersChange({ primaryReleaseYear: value });
                }
              }}
              className="w-full h-12 px-4 text-sm transition-all bg-white border-2 border-gray-200 shadow-sm rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
              placeholder="e.g. 2024 (1900-2030)"
            />
          </div>

          {/* Year */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Year
            </label>
            <input
              id="year"
              type="number"
              min="1900"
              max="2030"
              value={filters.year || ""}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "" || /^\d{4}$/.test(value)) {
                  handleFiltersChange({ year: value });
                }
              }
              }
              className="w-full h-12 px-4 text-sm transition-all bg-white border-2 border-gray-200 shadow-sm rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 focus:outline-none"
              placeholder="e.g. 2024 (1900-2030)"
            />
          </div>

          {/* Region */}
          <div>
            <label className="block mb-1 text-sm font-medium">
              Region
            </label>
            <select
              id="region"
              value={filters.region || ""}
              onChange={(e) => handleFiltersChange({ region: e.target.value })}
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
                onChange={(e) => handleFiltersChange({ includeAdult: e.target.checked })}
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