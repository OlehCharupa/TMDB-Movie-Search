import type { Filters } from "../types/movie";

export const API = {
  BASE_URL: "https://api.themoviedb.org/3",
  IMAGE_BASE_URL: "https://image.tmdb.org/t/p",
};

export const UI = {
  DEBOUNCE_DELAY: 500,
  AUTOCOMPLETE_LIMIT: 5,
};

export const SEARCH = {
  MIN_QUERY_LENGTH: 2,
};

export const DEFAULT_FILTERS: Filters = {
  language: "en-US",
  year: "",
  primaryReleaseYear: "",
  region: "",
  includeAdult: false,
};

export const CURRENT_YEAR = new Date().getFullYear();