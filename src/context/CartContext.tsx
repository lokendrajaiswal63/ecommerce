'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchCart, updateCartAPI } from '@/lib/api';

export interface CartItem {
    id: string; // product id
    quantity: number;
    title: string;
    price: number;
    image: string;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (product: any, qty?: number) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, qty: number) => void;
    total: number;
    cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [cartId, setCartId] = useState<string>('');

    // Load Cart ID and Fetch Initial Cart
    useEffect(() => {
        let storedCartId = localStorage.getItem('trustcart_cart_id');
        if (!storedCartId) {
            storedCartId = Math.random().toString(36).substring(7);
            localStorage.setItem('trustcart_cart_id', storedCartId);
        }
        setCartId(storedCartId);

        // Fetch remote cart
        fetchCart(storedCartId).then(data => {
            if (Array.isArray(data) && data.length > 0) {
                setItems(data);
            }
        });
    }, []);

    // Sync Helper
    const syncCart = (newItems: CartItem[]) => {
        setItems(newItems);
        if (cartId) {
            updateCartAPI(cartId, newItems).catch(err => console.error('Failed to sync cart', err));
        }
    };

    const addToCart = (product: any, qty = 1) => {
        let newItems = [...items];
        const existing = newItems.find((i) => i.id === product.id);
        if (existing) {
            newItems = newItems.map((i) =>
                i.id === product.id ? { ...i, quantity: i.quantity + qty } : i
            );
        } else {
            newItems.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: Array.isArray(product.images) ? product.images[0] : (product.image || ''),
                quantity: qty,
            });
        }
        syncCart(newItems);
    };

    const removeFromCart = (id: string) => {
        const newItems = items.filter((i) => i.id !== id);
        syncCart(newItems);
    };

    const updateQuantity = (id: string, qty: number) => {
        if (qty < 1) return;
        const newItems = items.map((i) => (i.id === id ? { ...i, quantity: qty } : i));
        syncCart(newItems);
    };

    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{ items, addToCart, removeFromCart, updateQuantity, total, cartCount }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within a CartProvider');
    return context;
}
