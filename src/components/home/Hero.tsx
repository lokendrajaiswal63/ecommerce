'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MarqueeBar } from './hero/MarqueeBar';
import { CountdownTimer } from './hero/CountdownTimer';
import { CouponCard } from './hero/CouponCard';
import { TrustIndicators } from './hero/TrustIndicators';
import { ProductCard } from '@/components/shared/ProductCard'; // Reusing efficient card
import { db } from '@/lib/db';
import { useTranslation } from '@/lib/i18n/useTranslation';

const ALL_PRODUCTS = db.getProducts({ limit: 10 }); // Fetch directly from source of truth
const MOCK_FLASH_PRODUCTS = [
    { ...ALL_PRODUCTS[0], price: 1499, originalPrice: 2999 },
    { ...ALL_PRODUCTS[1], price: 899, originalPrice: 1999 },
    { ...ALL_PRODUCTS[2], price: 12499, originalPrice: 24999 },
];

export function Hero() {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col">
            <MarqueeBar />

            <section className="relative min-h-[90vh] bg-gradient-to-br from-background via-secondary/20 to-primary/5 overflow-hidden pb-12">
                {/* Decorative Glows */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full mix-blend-multiply opacity-50 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/30 blur-[100px] rounded-full mix-blend-multiply opacity-50"></div>

                <div className="container mx-auto px-4 pt-12 md:pt-20 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">

                        {/* LEFT: Text Content */}
                        <div className="flex-1 space-y-8 text-center lg:text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 text-red-600 font-bold text-sm tracking-wide mb-6 shadow-sm border border-red-200">
                                    <Zap className="w-4 h-4 fill-red-600" /> {t('flashSaleLive')}
                                </div>
                                <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-6 text-foreground drop-shadow-sm">
                                    {t('flashDeals')} <br />
                                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-amber-600">{t('smartShopping')}</span>
                                </h1>
                                <p className="text-xl md:text-2xl font-medium text-primary/80 mb-4 italic">
                                    {t('tagline')}
                                </p>
                                <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                                    {t('heroSubtitle')}
                                </p>
                            </motion.div>

                            <motion.div
                                className="flex flex-col items-center lg:items-start gap-6"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <CountdownTimer />

                                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                                    <Button size="lg" className="h-14 px-8 rounded-full text-lg font-bold shadow-lg shadow-primary/25 hover:scale-105 transition-transform" asChild>
                                        <Link href="/search">
                                            {t('shopFlashDeals')} <ArrowRight className="ml-2 w-5 h-5" />
                                        </Link>
                                    </Button>
                                    <Button size="lg" variant="outline" className="h-14 px-8 rounded-full text-lg font-medium hover:bg-secondary/50" onClick={() => document.getElementById('coupons-row')?.scrollIntoView({ behavior: 'smooth' })}>
                                        <Sparkles className="mr-2 w-5 h-5 text-amber-500" /> {t('claimCoupons')}
                                    </Button>
                                </div>
                            </motion.div>

                            {/* Trust Badges Row */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                <TrustIndicators />
                            </motion.div>
                        </div>

                        {/* RIGHT: Floating Cards Visual */}
                        <div className="flex-1 w-full max-w-lg lg:max-w-xl relative h-[500px] hidden md:block">
                            {/* Abstract Backdrop */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl transform scale-75"></div>

                            {/* Floating Cards Staggered */}
                            <motion.div
                                className="absolute top-0 right-10 z-20 w-64"
                                animate={{ y: [0, -15, 0] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            >
                                <div className="relative group">
                                    <div className="absolute -top-3 -right-3 z-30 bg-red-600 text-white font-bold text-xs px-2 py-1 rounded shadow-lg animate-bounce">-50%</div>
                                    <ProductCard product={MOCK_FLASH_PRODUCTS[0]} />
                                </div>
                            </motion.div>

                            <motion.div
                                className="absolute top-40 left-0 z-30 w-64"
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                            >
                                <div className="relative group shadow-2xl rounded-xl">
                                    <div className="absolute -top-3 -left-3 z-30 bg-amber-500 text-white font-bold text-xs px-2 py-1 rounded shadow-lg">Trending 🔥</div>
                                    <ProductCard product={MOCK_FLASH_PRODUCTS[1]} />
                                </div>
                            </motion.div>

                            <motion.div
                                className="absolute bottom-10 right-4 z-10 w-60 opacity-80 scale-90 blur-[1px]"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
                            >
                                <ProductCard product={MOCK_FLASH_PRODUCTS[2]} />
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Coupon Cards Section */}
                <div id="coupons-row" className="container mx-auto px-4 mt-20">
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <CouponCard code="TRUST10" desc="Flat 10% OFF > ₹999" color="bg-blue-50/50" />
                        <CouponCard code="FREESHIP" desc="Free Delivery Today" color="bg-green-50/50" />
                        <CouponCard code="NEWUSER50" desc="₹50 Cashback for New Users" color="bg-purple-50/50" />
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
