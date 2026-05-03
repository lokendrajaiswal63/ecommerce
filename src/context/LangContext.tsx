'use client';

import React, { createContext, useContext, useState } from 'react';

type Lang = 'en' | 'hi';

interface LangContextType {
    lang: Lang;
    toggleLang: () => void;
    t: (key: string) => string;
}

const translations = {
    en: {
        searchPlaceholder: 'Search for products, brands and more...',
        navFashion: 'Fashion',
        navElectronics: 'Electronics',
        navGroceries: 'Groceries',
        navLifestyle: 'Lifestyle',
        cartParams: 'Cart',
        login: 'Login',
        securePayments: 'Secure Payments',
        verifiedReviews: 'Verified Reviews',
        trustTitle: 'Trust & Security',
    },
    hi: {
        searchPlaceholder: 'उत्पादों, ब्रांडों आदि के लिए खोजें...',
        navFashion: 'फैशन',
        navElectronics: 'इलेक्ट्रॉनिक्स',
        navGroceries: 'किराना',
        navLifestyle: 'जीवन शैली',
        cartParams: 'कार्ट',
        login: 'लॉग इन',
        securePayments: 'सुरक्षित भुगतान',
        verifiedReviews: 'सत्यापित समीक्षाएं',
        trustTitle: 'विश्वास और सुरक्षा',
    }
};

const LangContext = createContext<LangContextType | undefined>(undefined);

export function LangProvider({ children }: { children: React.ReactNode }) {
    const [lang, setLang] = useState<Lang>('en');

    const toggleLang = () => {
        setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
    };

    const t = (key: string) => {
        // @ts-ignore
        return translations[lang][key] || key;
    };

    return (
        <LangContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LangContext.Provider>
    );
}

export function useLang() {
    const context = useContext(LangContext);
    if (!context) throw new Error('useLang must be used within a LangProvider');
    return context;
}
