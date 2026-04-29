import { useQuery } from "@tanstack/react-query";
import { getCountries, getLanguages, getPrimaryTranslations } from "../services/moviesApi";

export const useLanguages = () => {
  return useQuery({
    queryKey: ["languages"],
    queryFn: getLanguages,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
};

export const useCountries = () => {
  return useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
};

export const useTranslations = () => {
  return useQuery({
    queryKey: ["translations"],
    queryFn: getPrimaryTranslations,
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
};