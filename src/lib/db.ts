
import { PRODUCTS_SEED } from './products_seed';

// No longer defining inline seed to keep file size manageable
/* 
   PRODUCTS_SEED imported from external file contains 400+ items.
*/

// In-memory DB
class Database {
    private products = PRODUCTS_SEED;
    private carts = new Map<string, any[]>();
    private orders = new Map<string, any>();

    // Product Methods
    getProducts(query: any) {
        let result = [...this.products];

        // Search
        if (query.q) {
            const q = query.q.toLowerCase();
            // Simple Typo Support (simulated)
            // For real typo tolerance we'd use levenshtein or regex, simplified here:
            result = result.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q)
            );
        }

        // Filter
        if (query.category && query.category !== 'all') {
            result = result.filter(p => p.category === query.category);
        }
        if (query.minPrice) {
            result = result.filter(p => p.price >= parseInt(query.minPrice));
        }
        if (query.maxPrice) {
            result = result.filter(p => p.price <= parseInt(query.maxPrice));
        }

        // Sort
        if (query.sort === 'price-low-high') {
            result.sort((a, b) => a.price - b.price);
        } else if (query.sort === 'price-high-low') {
            result.sort((a, b) => b.price - a.price);
        } else if (query.sort === 'new') {
            // Mock new arrivals simply by reversing or random
            result = result.reverse();
        }

        // Limit
        if (query.limit) {
            result = result.slice(0, parseInt(query.limit));
        }

        return result;
    }

    getProductById(id: string) {
        return this.products.find(p => p.id === id);
    }

    // Cart Methods
    getCart(cartId: string) {
        return this.carts.get(cartId) || [];
    }

    updateCart(cartId: string, items: any[]) {
        this.carts.set(cartId, items);
        return items;
    }

    // Order Methods
    createOrder(order: any) {
        this.orders.set(order.orderId, order);
        // Clear cart
        this.carts.delete(order.cartId);
        return order;
    }

    getOrder(orderId: string) {
        return this.orders.get(orderId);
    }
}

export const db = new Database();
