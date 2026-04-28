export const getYear = (date?: string) => {
  if (!date) return "";
  return new Date(date).getFullYear();
};