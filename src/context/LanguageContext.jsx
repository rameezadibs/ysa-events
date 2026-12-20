import React, { createContext, useContext, useEffect } from 'react';
import { translations } from '../data/content';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const lang = 'en';
  const isRTL = false;

  useEffect(() => {
    localStorage.setItem('ysa_lang', 'en');
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, []);

  const toggleLanguage = () => {};
  const setLanguage = () => {};
  const t = translations.en;

  return (
    <LanguageContext.Provider value={{ lang, isRTL, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
