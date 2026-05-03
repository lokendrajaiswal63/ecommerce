
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);

    const query = {
        q: searchParams.get('q'),
        category: searchParams.get('category'),
        minPrice: searchParams.get('min') || searchParams.get('minPrice'),
        maxPrice: searchParams.get('max') || searchParams.get('maxPrice'),
        sort: searchParams.get('sort'),
        limit: searchParams.get('limit')
    };

    const products = db.getProducts(query);

    return NextResponse.json(products);
}
