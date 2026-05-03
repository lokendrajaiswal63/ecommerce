'use client';

import { motion } from 'framer-motion';
import { Flame } from 'lucide-react';
import { ProductCard } from '@/components/shared/ProductCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useTranslation } from '@/lib/i18n/useTranslation';

// Mock data (could be passed as props or fetched)
import { db } from '@/lib/db';

export function TrendingDealsRow() {
    const { t } = useTranslation();

    // Just taking first 4 from DB
    const deals = db.getProducts({ limit: 4 }).map(p => ({
        ...p,
        price: Math.floor(p.price * 0.8), // Simulating deal price
        originalPrice: p.price
    }));

    return (
        <section className="py-12 bg-muted/30 border-y border-border/50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-red-100 rounded-full text-red-600 animate-pulse">
                            <Flame className="w-6 h-6 fill-red-600" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{t('trendingDeals')}</h2>
                    </div>
                    <Button variant="link" className="text-primary font-semibold" asChild>
                        <Link href="/search?sort=price-low-high">{t('viewAllDeals')}</Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {deals.map((product, i) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="relative">
                                <div className="absolute top-2 left-2 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-md">
                                    -20% DEAL
                                </div>
                                <ProductCard product={product} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
