import { CURRENT_YEAR } from "../constants";

export const isValidYear = (year?: string) => {
  if (!year) return true;

  const num = Number(year);

  return num >= 1900 && num <= CURRENT_YEAR;
};