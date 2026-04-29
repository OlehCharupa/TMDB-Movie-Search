import { useMemo } from "react";
import { useTranslations, useLanguages, useCountries } from "./useConfig";

export type LanguageOption = {
  languageCode: string;
  countryLanguage: string;
  countryName: string;
  countryCode: string
};

export const useLanguageOptions = () => {
  const { data: translations = [] } = useTranslations();
  const { data: languages = [] } = useLanguages();
  const { data: countries = [] } = useCountries();

  return useMemo<LanguageOption[]>(() => {
    if (!translations.length) return [];

    const languageMap = Object.fromEntries(
      languages.map((l) => [l.iso_639_1, l.english_name])
    );

    const countryMap = Object.fromEntries(
      countries.map((c) => [c.iso_3166_1, c.english_name])
    );

    return translations.map((code: string) => {
      const [langCode, countryCode] = code.split("-");

      const languageName = languageMap[langCode] || langCode;
      const countryName = countryMap[countryCode] || countryCode;

      return {
        languageCode: code,
        countryLanguage: `${languageName} (${countryName})`,
        countryName: countryName,
        countryCode: countryCode
      };
    }).sort((a, b) => a.countryLanguage.localeCompare(b.countryLanguage));
  }, [translations, languages, countries]);
};