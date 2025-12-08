import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Language, TranslationResource } from '../types';
import { translations } from '../utils/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationResource;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children?: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);

  const dir = language === Language.ARABIC ? 'rtl' : 'ltr';
  const t = translations[language];

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = language.toLowerCase();
    
    // Switch font family for Arabic
    if (language === Language.ARABIC) {
        document.body.style.fontFamily = '"Cairo", "Lato", sans-serif';
    } else {
        document.body.style.fontFamily = '"Lato", sans-serif';
    }
  }, [language, dir]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};