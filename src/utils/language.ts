// Language detection and management utilities

export type Language = 'zh' | 'en';

export interface LanguageConfig {
  code: Language;
  name: string;
  flag: string;
  region: string;
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  {
    code: 'zh',
    name: '中文',
    flag: '🇨🇳',
    region: 'CN'
  },
  {
    code: 'en',
    name: 'English',
    flag: '🇺🇸',
    region: 'US'
  }
];

// Detect user's language based on location and browser settings
export function detectUserLanguage(): Language {
  // Check if user has manually selected a language
  const savedLanguage = localStorage.getItem('user-language') as Language;
  if (savedLanguage && SUPPORTED_LANGUAGES.some(lang => lang.code === savedLanguage)) {
    return savedLanguage;
  }

  // Try to detect from browser timezone
  try {
    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    
    // China timezones
    if (timezone.includes('Shanghai') || 
        timezone.includes('Beijing') || 
        timezone.includes('Chongqing') ||
        timezone.includes('Urumqi') ||
        timezone.includes('Hong_Kong') ||
        timezone.includes('Macau') ||
        timezone.includes('Taipei')) {
      return 'zh';
    }
  } catch (error) {
    console.warn('Failed to detect timezone:', error);
  }

  // Try to detect from browser language
  try {
    const browserLang = navigator.language || (navigator as any).userLanguage;
    
    if (browserLang.startsWith('zh')) {
      return 'zh';
    }
    
    if (browserLang.startsWith('en')) {
      return 'en';
    }
  } catch (error) {
    console.warn('Failed to detect browser language:', error);
  }

  // Try to detect from IP geolocation (if available)
  // This would require an external service like ipapi.co or similar
  // For now, we'll use a fallback method
  
  // Default to English for non-China regions
  return 'en';
}

// Set user's preferred language
export function setUserLanguage(language: Language): void {
  localStorage.setItem('user-language', language);
}

// Get current language
export function getCurrentLanguage(): Language {
  return detectUserLanguage();
}

// Check if current language is Chinese
export function isChinese(): boolean {
  return getCurrentLanguage() === 'zh';
}

// Check if current language is English
export function isEnglish(): boolean {
  return getCurrentLanguage() === 'en';
}
