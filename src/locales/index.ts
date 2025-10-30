// Translation index file
import { zh } from './zh';
import { en } from './en';
import { Language } from '@/utils/language';

export const translations = {
  zh,
  en
};

export function getTranslation(language: Language, key: string, params?: Record<string, string | number>): string {
  const translation = translations[language];
  
  if (!translation) {
    console.warn(`Translation not found for language: ${language}`);
    return key;
  }

  let text = translation[key as keyof typeof translation];
  
  if (!text) {
    console.warn(`Translation key not found: ${key}`);
    return key;
  }

  // Replace parameters in the translation
  if (params) {
    Object.entries(params).forEach(([paramKey, value]) => {
      text = text.replace(new RegExp(`{{${paramKey}}}`, 'g'), String(value));
    });
  }

  return text;
}

export { zh, en };
