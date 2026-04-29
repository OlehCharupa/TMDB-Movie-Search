const KEY = "search_history";

export const getSearchHistory = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

export const saveSearchHistory = (query: string) => {
  if (!query.trim()) return;

  const history = getSearchHistory();

  const updated = [
    query,
    ...history.filter((q) => q !== query),
  ].slice(0, 5);

  localStorage.setItem(KEY, JSON.stringify(updated));
};