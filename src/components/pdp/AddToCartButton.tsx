'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';

export function AddToCartButton({ product }: { product: any }) {
    const { addToCart } = useCart();
    const [loading, setLoading] = useState(false);

    const handleAdd = () => {
        setLoading(true);
        // Simulate network delay for "Trust" feel (verifying stock)
        setTimeout(() => {
            addToCart(product, 1);
            setLoading(false);
            toast.success(`${product.title} added to cart!`);
        }, 500);
    };

    return (
        <Button
            size="lg"
            className="flex-1 text-lg font-semibold h-12"
            onClick={handleAdd}
            disabled={loading || product.stock !== 'In Stock'}
        >
            {loading ? (
                'Verifying Stock...'
            ) : (
                <>
                    <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
                </>
            )}
        </Button>
    );
}
