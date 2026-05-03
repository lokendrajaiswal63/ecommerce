'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ProductCard } from '@/components/shared/ProductCard';
import { fetchRecommendations } from '@/lib/api';

export function RecommendedSection({ currentProductId }: { currentProductId: string }) {
    const [recommendations, setRecommendations] = useState<any[]>([]);

    useEffect(() => {
        fetchRecommendations(currentProductId).then(setRecommendations);
    }, [currentProductId]);

    if (recommendations.length === 0) return null;

    return (
        <section className="mt-16">
            <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary fill-primary/20" />
                <h2 className="text-2xl font-bold">Recommended For You (AI)</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recommendations.map(product => (
                    <div key={product.id} className="relative group">
                        {product.recommendedReason && (
                            <div className="absolute -top-3 left-0 right-0 z-10 mx-2">
                                <div className="bg-gradient-to-r from-violet-500 to-primary text-white text-[10px] font-medium px-2 py-1 rounded-t-lg text-center shadow-lg truncate">
                                    ✨ {product.recommendedReason}
                                </div>
                            </div>
                        )}
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
        </section>
    );
}
