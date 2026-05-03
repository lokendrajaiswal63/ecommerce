
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Get Cart
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const cartId = searchParams.get('cartId');

    if (!cartId) return NextResponse.json([]);

    const items = db.getCart(cartId);
    return NextResponse.json(items);
}

// Update Cart
export async function POST(request: Request) {
    const body = await request.json();
    const { cartId, items } = body;

    if (!cartId || !items) {
        return NextResponse.json({ error: 'Missing cartId or items' }, { status: 400 });
    }

    const updatedItems = db.updateCart(cartId, items);
    return NextResponse.json(updatedItems);
}
