'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Star, Filter, ArrowDownWideNarrow, BarChart3 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { motion, AnimatePresence } from 'framer-motion';
import { Review, generateReviews } from '@/lib/reviews/generateReviews';
import { getOrders } from '@/lib/orders/mockOrders';
import { ReviewCard } from './ReviewCard';
import { AddReviewForm } from './AddReviewForm';

interface ReviewsSectionProps {
    productId: string;
}

export function ReviewsSection({ productId }: ReviewsSectionProps) {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(10);
    const [sortBy, setSortBy] = useState('recent');
    const [filterRating, setFilterRating] = useState<number | 'all'>('all');
    const [hasPurchased, setHasPurchased] = useState(false);

    // Initial Data Load
    useEffect(() => {
        // 1. Generate Base Reviews
        const baseReviews = generateReviews(productId, 15);

        // 2. Load User Reviews from LocalStorage
        const stored = localStorage.getItem(`trustcart_reviews_${productId}`);
        const userReviews = stored ? JSON.parse(stored) : [];

        // 3. Combine (User reviews first)
        // Sort both by date descending generally, but we'll re-sort anyway
        setReviews([...userReviews, ...baseReviews]);
        setLoading(false);

        // 4. Check if user purchased this product
        const orders = getOrders();
        const purchased = orders.some(order =>
            order.status !== 'Cancelled' && order.status !== 'Returned' &&
            order.items.some(item => item.productId === productId)
        );
        setHasPurchased(purchased);
    }, [productId]);

    const handleAddReview = (newReview: Review) => {
        // Update State
        setReviews(prev => [newReview, ...prev]);

        // Update LocalStorage
        const stored = localStorage.getItem(`trustcart_reviews_${productId}`);
        const userReviews = stored ? JSON.parse(stored) : [];
        localStorage.setItem(`trustcart_reviews_${productId}`, JSON.stringify([newReview, ...userReviews]));
    };

    // Derived Stats
    const stats = useMemo(() => {
        if (reviews.length === 0) return { avg: 0, total: 0, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };

        const total = reviews.length;
        const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
        const avg = (sum / total).toFixed(1);

        const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        reviews.forEach(r => {
            const rt = Math.round(r.rating) as keyof typeof distribution;
            if (distribution[rt] !== undefined) distribution[rt]++;
        });

        return { avg, total, distribution };
    }, [reviews]);

    // Filtering & Sorting
    const displayedReviews = useMemo(() => {
        let res = [...reviews];

        // Filter
        if (filterRating !== 'all') {
            res = res.filter(r => Math.round(r.rating) === filterRating);
        }

        // Sort
        if (sortBy === 'recent') {
            res.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        } else if (sortBy === 'highest') {
            res.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === 'lowest') {
            res.sort((a, b) => a.rating - b.rating);
        }

        return res;
    }, [reviews, filterRating, sortBy]);

    const visibleReviews = displayedReviews.slice(0, visibleCount);

    if (loading) return <div className="py-10 text-center">Loading reviews...</div>;

    return (
        <section className="py-12 bg-background" id="reviews">
            <div className="container px-4 md:px-6 max-w-6xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <h2 className="text-2xl font-bold tracking-tight">Customer Reviews</h2>
                    <span className="text-muted-foreground text-sm">({stats.total})</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Left Column: Stats & Add Review Form */}
                    <div className="lg:col-span-4 space-y-8 h-fit lg:sticky lg:top-24">
                        {/* Rating Snapshot */}
                        <div className="bg-card border rounded-xl p-6 shadow-sm">
                            <div className="flex items-end gap-3 mb-6">
                                <span className="text-5xl font-bold text-foreground">{stats.avg}</span>
                                <div className="mb-2">
                                    <div className="flex text-yellow-500 mb-1">
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <Star key={s} className={`h-5 w-5 ${s <= Math.round(Number(stats.avg)) ? 'fill-current' : 'text-muted-foreground/30 fill-transparent'}`} />
                                        ))}
                                    </div>
                                    <p className="text-xs text-muted-foreground font-medium">{stats.total} verified ratings</p>
                                </div>
                            </div>

                            <Separator className="my-4" />

                            <div className="space-y-3">
                                {[5, 4, 3, 2, 1].map((stars) => {
                                    const count = stats.distribution[stars as keyof typeof stats.distribution];
                                    const percent = (count / stats.total) * 100;
                                    return (
                                        <div key={stars} className="flex items-center gap-3 text-sm">
                                            <div className="flex items-center w-12 gap-1">
                                                <span className="font-semibold">{stars}</span>
                                                <Star className="h-3 w-3 text-muted-foreground" />
                                            </div>
                                            <Progress value={percent} className="h-2" />
                                            <span className="w-10 text-right text-muted-foreground text-xs">{count}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Add Review Form */}
                        {hasPurchased ? (
                            <AddReviewForm productId={productId} onReviewAdded={handleAddReview} />
                        ) : (
                            <div className="p-6 border rounded-lg bg-muted/20 text-center">
                                <h3 className="font-semibold mb-2">Haven't purchased this yet?</h3>
                                <p className="text-sm text-muted-foreground">
                                    You can only write a review for products you have purchased from TrustCart.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Review Filters & List */}
                    <div className="lg:col-span-8">
                        {/* Controls */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6 bg-muted/30 p-4 rounded-lg">
                            <div className="flex flex-wrap gap-2 items-center">
                                <span className="text-sm font-medium mr-2 flex items-center gap-2">
                                    <Filter className="h-4 w-4" /> Filter:
                                </span>
                                <Button
                                    variant={filterRating === 'all' ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setFilterRating('all')}
                                    className="h-8 rounded-full"
                                >
                                    All
                                </Button>
                                {[5, 4, 3, 2, 1].map(r => (
                                    <Button
                                        key={r}
                                        variant={filterRating === r ? 'secondary' : 'ghost'}
                                        size="sm"
                                        onClick={() => setFilterRating(r)}
                                        className={`h-8 rounded-full border ${filterRating === r ? 'bg-primary/10 text-primary border-primary/20' : 'border-dashed'}`}
                                    >
                                        {r} ★
                                    </Button>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <Select value={sortBy} onValueChange={setSortBy}>
                                    <SelectTrigger className="w-[180px] h-9">
                                        <div className="flex items-center gap-2">
                                            <ArrowDownWideNarrow className="h-4 w-4 text-muted-foreground" />
                                            <SelectValue />
                                        </div>
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="recent">Most Recent</SelectItem>
                                        <SelectItem value="highest">Highest Rated</SelectItem>
                                        <SelectItem value="lowest">Lowest Rated</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Reviews List */}
                        <div className="space-y-4">
                            <AnimatePresence mode="popLayout">
                                {visibleReviews.length > 0 ? (
                                    visibleReviews.map((review) => (
                                        <motion.div
                                            key={review.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <ReviewCard review={review} />
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="py-12 text-center border-2 border-dashed rounded-xl">
                                        <BarChart3 className="h-10 w-10 mx-auto text-muted-foreground/30 mb-3" />
                                        <p className="text-muted-foreground">No reviews match your filter.</p>
                                        <Button variant="link" onClick={() => setFilterRating('all')}>Clear filters</Button>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Load More */}
                        {visibleReviews.length < displayedReviews.length && (
                            <div className="mt-8 text-center">
                                <Button
                                    variant="outline"
                                    size="lg"
                                    className="min-w-[200px]"
                                    onClick={() => setVisibleCount(prev => prev + 10)}
                                >
                                    Load More Reviews
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
