
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
        return NextResponse.json({ error: 'ProductId required' }, { status: 400 });
    }

    const product = db.getProductById(productId);
    if (!product) return NextResponse.json([]);

    // Mock AI: Get items from same category excluding current
    const related = db.getProducts({ category: product.category, limit: 10 })
        .filter(p => p.id !== productId)
        .slice(0, 4)
        .map(p => ({
            ...p,
            recommendedReason: `Recommended because you're interested in ${product.category}`
        }));

    return NextResponse.json(related);
}
