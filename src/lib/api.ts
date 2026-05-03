
const API_BASE = '/api';

export async function fetchProducts(params = {}) {
    const query = new URLSearchParams(params as any).toString();
    const res = await fetch(`${API_BASE}/products?${query}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
}

export async function fetchProduct(id: string) {
    const res = await fetch(`${API_BASE}/products/${id}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
}

export async function fetchTrustScore(productId: string) {
    const res = await fetch(`${API_BASE}/trust-score?productId=${productId}`);
    return res.json();
}

export async function fetchRecommendations(productId: string) {
    const res = await fetch(`${API_BASE}/recommendations?productId=${productId}`);
    return res.json();
}

export async function checkout(data: any) {
    const res = await fetch(`${API_BASE}/checkout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw { status: res.status, ...json };
    return json;
}


export async function fetchOrder(orderId: string) {
    const res = await fetch(`${API_BASE}/orders/${orderId}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
}

export async function fetchCart(cartId: string) {
    const res = await fetch(`${API_BASE}/cart?cartId=${cartId}`);
    if (!res.ok) return [];
    return res.json();
}

export async function updateCartAPI(cartId: string, items: any[]) {
    const res = await fetch(`${API_BASE}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cartId, items }),
    });
    return res.json();
}
