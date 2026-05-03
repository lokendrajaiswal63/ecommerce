'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search as SearchIcon, SlidersHorizontal } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { ProductCard } from '@/components/shared/ProductCard';
import { CATEGORIES } from '@/lib/mockData'; // Keep categories constant
import { fetchProducts } from '@/lib/api';

const TYPO_MAP: Record<string, string> = {
    'smartphne': 'SMARTPHONE',
    'hedphones': 'HEADPHONES',
    'lptop': 'LAPTOP',
    'shirtt': 'SHIRT',
    'grocry': 'GROCERY'
};

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const initialQuery = searchParams.get('q') || '';
    const initialCategory = searchParams.get('category') || 'all';

    const [query, setQuery] = useState(initialQuery);
    const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
    const [category, setCategory] = useState(initialCategory);
    const [priceRange, setPriceRange] = useState([0, 100000]);
    const [sortBy, setSortBy] = useState('relevance');

    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query);
        }, 500);
        return () => clearTimeout(timer);
    }, [query]);

    // Fetch Products Effect
    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            try {
                const data = await fetchProducts({
                    q: debouncedQuery,
                    category: category !== 'all' ? category : undefined,
                    minPrice: priceRange[0], // API expects minPrice
                    maxPrice: priceRange[1], // API expects maxPrice
                    sort: sortBy
                });
                setProducts(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        loadProducts();
    }, [debouncedQuery, category, priceRange, sortBy]);

    // Update URL on filter change (Optional, but good UX)
    useEffect(() => {
        const params = new URLSearchParams();
        if (debouncedQuery) params.set('q', debouncedQuery);
        if (category !== 'all') params.set('category', category);

        // We don't push every state change to URL to avoid history spam, 
        // but typically you would for shareability.
        // router.replace(`/search?${params.toString()}`);
    }, [debouncedQuery, category]);

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col gap-6">
                {/* Search Header */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full md:max-w-xl">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Search for products (try 'smartphne')..."
                            className="pl-10 h-12 text-lg"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" className="flex-1 md:flex-none">
                                    <SlidersHorizontal className="w-4 h-4 mr-2" /> Filters
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left">
                                <SheetHeader>
                                    <SheetTitle>Filters</SheetTitle>
                                    <SheetDescription>Refine your search results</SheetDescription>
                                </SheetHeader>
                                <div className="py-6 space-y-6">
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-medium">Category</h3>
                                        <div className="space-y-2">
                                            <div className="flex items-center space-x-2">
                                                <Checkbox id="cat-all" checked={category === 'all'} onCheckedChange={() => setCategory('all')} />
                                                <label htmlFor="cat-all" className="text-sm font-medium leading-none">All Categories</label>
                                            </div>
                                            {CATEGORIES.map(cat => (
                                                <div key={cat.id} className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id={`cat-${cat.id}`}
                                                        checked={category === cat.id}
                                                        onCheckedChange={() => setCategory(cat.id)}
                                                    />
                                                    <label htmlFor={`cat-${cat.id}`} className="text-sm font-medium leading-none">{cat.name}</label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-sm font-medium">Price Range</h3>
                                        <Slider
                                            defaultValue={[0, 50000]}
                                            max={150000}
                                            step={1000}
                                            value={priceRange}
                                            onValueChange={(val) => setPriceRange(val as any)}
                                            onValueCommit={(val) => setPriceRange(val as any)}
                                        />
                                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                                            <span>₹{priceRange[0]}</span>
                                            <span>₹{priceRange[1]}+</span>
                                        </div>
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>

                        <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="relevance">Relevance</SelectItem>
                                <SelectItem value="price-low-high">Price: Low to High</SelectItem>
                                <SelectItem value="price-high-low">Price: High to Low</SelectItem>
                                <SelectItem value="new">New </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Results Info */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{loading ? 'Searching...' : `${products.length} results found`}</span>
                    {TYPO_MAP[query.toLowerCase()] && (
                        <span className="text-primary italic">
                            Did you mean <button className="underline font-bold" onClick={() => setQuery(TYPO_MAP[query.toLowerCase()])}>"{TYPO_MAP[query.toLowerCase()]}"</button>?
                        </span>
                    )}
                </div>

                {/* Product Grid */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    !loading && (
                        <div className="text-center py-20 bg-muted/20 rounded-lg">
                            <h3 className="text-lg font-semibold">No products found</h3>
                            <p className="text-muted-foreground">Try searching for "Headphones" or "Tea"</p>
                            <Button variant="link" onClick={() => { setQuery(''); setCategory('all'); }}>Clear all filters</Button>
                        </div>
                    )
                )}

                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map(i => <div key={i} className="h-[300px] bg-muted animate-pulse rounded-xl" />)}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center">Loading search...</div>}>
            <SearchContent />
        </Suspense>
    );
}
