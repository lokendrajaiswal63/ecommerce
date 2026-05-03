'use client';

import { CartProvider } from '@/context/CartContext';
import { LangProvider } from '@/context/LangContext';

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <LangProvider>
            <CartProvider>{children}</CartProvider>
        </LangProvider>
    );
}
