import React, { createContext, useState, useContext, useEffect, useMemo } from 'react';
import { translations, LanguageCode } from '../lib/translations';

interface LanguageContextType {
    language: LanguageCode;
    setLanguage: (language: string) => void;
    t: (key: string, options?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<LanguageCode>(() => {
        try {
            const storedLang = localStorage.getItem('mathAppLang');
            return (storedLang as LanguageCode) || 'vi';
        } catch {
            return 'vi';
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem('mathAppLang', language);
        } catch (e) {
            console.error("Failed to save language to localStorage", e);
        }
    }, [language]);

    const setLanguage = (lang: string) => {
        if (lang in translations) {
            setLanguageState(lang as LanguageCode);
        }
    };
    
    const t = useMemo(() => (key: string, options?: Record<string, string | number>): string => {
        let translation = translations[language][key] || translations['en'][key] || key;
        if (options) {
            Object.entries(options).forEach(([k, value]) => {
                translation = translation.replace(`{{${k}}}`, String(value));
            });
        }
        return translation;
    }, [language]);

    const value = { language, setLanguage, t };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
