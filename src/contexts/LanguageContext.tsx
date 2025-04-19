
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations } from '@/utils/languageUtils';
import { useToast } from "@/hooks/use-toast";

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Store the last selected language in localStorage
const LANGUAGE_STORAGE_KEY = 'medico-language-preference';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { toast } = useToast();
  
  // Try to get the language from localStorage or default to English
  const getInitialLanguage = (): Language => {
    if (typeof window === 'undefined') return "english";
    
    // Try to detect user's browser language
    const browserLang = navigator.language.toLowerCase();
    const detectedLang = 
      browserLang.startsWith('hi') ? 'hindi' :
      browserLang.startsWith('kn') ? 'kannada' :
      browserLang.startsWith('ta') ? 'tamil' :
      browserLang.startsWith('te') ? 'telugu' :
      browserLang.startsWith('ml') ? 'malayalam' : 'english';
    
    const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return (savedLanguage as Language) || detectedLang;
  };
  
  const [currentLanguage, setCurrentLanguage] = useState<Language>(getInitialLanguage);

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    
    // Show a toast notification when language changes
    if (translations[lang]?.languageChanged) {
      toast({
        title: translations[lang].languageChanged,
        duration: 3000,
      });
    }
  };

  // Translate function that gets text from translations object
  const t = (key: string): string => {
    return translations[currentLanguage]?.[key] || translations.english[key] || key;
  };

  // Set the language on the HTML tag for accessibility and SEO
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = currentLanguage === 'english' ? 'en' : 
                                     currentLanguage === 'hindi' ? 'hi' :
                                     currentLanguage === 'kannada' ? 'kn' :
                                     currentLanguage === 'tamil' ? 'ta' :
                                     currentLanguage === 'telugu' ? 'te' :
                                     currentLanguage === 'malayalam' ? 'ml' : 'en';
      
      // Add RTL support if needed in the future
      // document.documentElement.dir = isRTL(currentLanguage) ? 'rtl' : 'ltr';
    }
  }, [currentLanguage]);

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
