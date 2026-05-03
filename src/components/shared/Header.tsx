'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ShoppingCart, Search, User, Menu, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Sheet,
    SheetContent,
    SheetTrigger
} from '@/components/ui/sheet';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCart } from '@/context/CartContext';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { CATEGORIES } from '@/lib/mockData';
import { AutocompleteSearchBar } from '@/components/search/AutocompleteSearchBar';

export function Header() {
    const { cartCount } = useCart();
    const { lang, setLang, t } = useTranslation();

    const changeLang = (l: string) => {
        setLang(l as any);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="md:hidden">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left">
                            <div className="flex flex-col gap-4 mt-8">
                                <h2 className="font-bold text-lg">{t('home')}</h2>
                                {CATEGORIES.map(cat => (
                                    <Link key={cat.id} href={`/?category=${cat.id}`} className="text-muted-foreground hover:text-primary transition-colors">
                                        {cat.name}
                                    </Link>
                                ))}
                            </div>
                        </SheetContent>
                    </Sheet>

                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-primary/10 p-1.5 rounded-full">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-primary">TrustCart</span>
                    </Link>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-6 ml-6 mr-4">
                    <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                        {t('home')}
                    </Link>
                    <Link href="/orders" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                        {t('orders')}
                    </Link>
                </nav>

                {/* Autocomplete Search Bar (Desktop) */}
                <AutocompleteSearchBar className="hidden md:block flex-1 max-w-md mx-4" />

                {/* Actions */}
                <div className="flex items-center gap-2">
                    {/* Language Dropdown */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="gap-1 px-2">
                                <Globe className="h-4 w-4" />
                                <span className="text-xs font-bold uppercase">{lang}</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => changeLang('en')}>English (EN)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => changeLang('hi')}>हिंदी (HI)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => changeLang('ta')}>தமிழ் (TA)</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => changeLang('bn')}>বাংলা (BN)</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <Button variant="ghost" size="icon" asChild className="md:hidden">
                        <Link href="/search">
                            <Search className="h-5 w-5" />
                        </Link>
                    </Button>

                    <Link href="/cart">
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingCart className="h-5 w-5" />
                            {cartCount > 0 && (
                                <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] rounded-full">
                                    {cartCount}
                                </Badge>
                            )}
                        </Button>
                    </Link>

                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/profile">
                            <User className="h-5 w-5" />
                        </Link>
                    </Button>
                </div>
            </div>
        </header>
    );
}
