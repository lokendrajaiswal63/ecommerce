'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Lang, translations } from './translations';
import { toast } from 'sonner';

interface LanguageContextType {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_NAMES: Record<Lang, string> = {
    en: "English",
    hi: "हिंदी",
    ta: "தமிழ்",
    bn: "বাংলা"
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLangState] = useState<Lang>('en');
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Load from local storage on mount
        const savedLang = localStorage.getItem('trustcart-lang') as Lang;
        if (savedLang && translations[savedLang]) {
            setLangState(savedLang);
        }
        setIsLoaded(true);
    }, []);

    const setLang = (newLang: Lang) => {
        setLangState(newLang);
        localStorage.setItem('trustcart-lang', newLang);

        // Show toast
        toast(`${translations[newLang].languageChanged} ${LANG_NAMES[newLang]}`);
    };

    const t = (key: string) => {
        return translations[lang][key] || key;
    };

    // Always provide context to avoid 'useTranslation must be used within LanguageProvider' error during SSR
    // We default to 'en' during SSR, and update to localStorage value on client mount.
    return (
        <LanguageContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useTranslation() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useTranslation must be used within a LanguageProvider');
    }
    return context;
}
