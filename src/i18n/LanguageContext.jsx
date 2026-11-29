import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../data/translations.js';

const LanguageContext = createContext(null);

function getInitialLanguage() {
  return window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'fr';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    const copy = translations[language];
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', copy.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', copy.pageDescription);
  }, [language]);

  const selectLanguage = (nextLanguage) => {
    window.localStorage.setItem('portfolio-language', nextLanguage);
    setLanguage(nextLanguage);
  };

  const value = useMemo(
    () => ({ language, setLanguage: selectLanguage, t: (key) => translations[language][key] }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
