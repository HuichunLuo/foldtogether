import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, detectUserLanguage, setUserLanguage, SUPPORTED_LANGUAGES } from '@/utils/language';
import { getTranslation } from '@/locales';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  isChinese: boolean;
  isEnglish: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(() => detectUserLanguage());

  // Update language and save to localStorage
  const setLanguage = (newLanguage: Language) => {
    setLanguageState(newLanguage);
    setUserLanguage(newLanguage);
  };

  // Translation function
  const t = (key: string, params?: Record<string, string | number>): string => {
    return getTranslation(language, key, params);
  };

  const isChinese = language === 'zh';
  const isEnglish = language === 'en';

  // Auto-detect language on mount
  useEffect(() => {
    const detectedLanguage = detectUserLanguage();
    if (detectedLanguage !== language) {
      setLanguageState(detectedLanguage);
    }
  }, []);

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    isChinese,
    isEnglish
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
