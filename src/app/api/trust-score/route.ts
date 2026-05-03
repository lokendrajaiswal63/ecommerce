
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
        return NextResponse.json({ error: 'ProductId required' }, { status: 400 });
    }

    const product = db.getProductById(productId);
    if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Calculate Trust Score based on metrics
    // Formula: (SellerRating * 4) + (VerifiedPercent * 0.4) + (ReturnDays * 1) + Base
    // Capped at 100
    // Example: 4.9 * 4 = 19.6 + 95 * 0.4 = 38 + 7 = 64.6 + 30 (Base) = 94.6

    const scoreMetrics = {
        sellerRatingScore: product.seller.rating * 4,
        verifiedReviewsScore: product.verifiedReviewsPercent * 0.4,
        returnPolicyScore: Math.min(product.returnPolicyDays, 15), // Cap return bonus
        base: 30
    };

    let totalScore = Object.values(scoreMetrics).reduce((a, b) => a + b, 0);
    totalScore = Math.min(Math.round(totalScore), 100);

    return NextResponse.json({
        score: totalScore,
        breakdown: {
            sellerRating: product.seller.rating,
            verifiedPercentage: product.verifiedReviewsPercent,
            returnPolicy: `${product.returnPolicyDays} Days Return`
        }
    });
}
