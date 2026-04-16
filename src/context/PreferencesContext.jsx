import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { locations, translations } from "../data/fallbackData";

const PreferencesContext = createContext(null);

const getInitialLocation = () => {
  const stored = localStorage.getItem("nammaserve_location");

  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (error) {
      return locations[0];
    }
  }

  return locations[0];
};

export const PreferencesProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("nammaserve_theme") || "light"
  );
  const [language, setLanguage] = useState(
    () => localStorage.getItem("nammaserve_language") || "EN"
  );
  const [location, setLocation] = useState(getInitialLocation);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("nammaserve_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("nammaserve_language", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("nammaserve_location", JSON.stringify(location));
  }, [location]);

  const t = (key) => {
    const current = translations[language] || translations.EN;
    return key.split(".").reduce((value, segment) => value?.[segment], current) || key;
  };

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      language,
      setLanguage,
      location,
      setLocation,
      locations,
      t
    }),
    [theme, language, location]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
